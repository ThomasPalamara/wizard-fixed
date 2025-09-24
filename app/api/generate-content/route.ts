import { type NextRequest, NextResponse } from "next/server";
import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";

export async function POST(request: NextRequest) {
  try {
    console.log("[v0] Content generation API called");
    const body = await request.json();
    const organization = body?.organization || {};
    const voice = body?.voice || { tones: [], customTones: [] };
    console.log("[v0] Request data:", {
      organization: organization?.name,
      voiceTones: voice?.tones?.length,
    });

    // Basic validation
    if (!organization || !organization.name) {
      console.error("[v0] Missing organization data");
      return NextResponse.json(
        { error: "Missing organization data", success: false },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      console.error("[v0] OpenAI API key not configured");
      return NextResponse.json(
        { error: "OpenAI API key not configured" },
        { status: 500 }
      );
    }

    const tonesList = [...(voice?.tones || []), ...(voice?.customTones || [])].join(", ");
    console.log("[v0] Using tones:", tonesList);

    console.log("[v0] Starting voice profile generation...");
    const { text: voiceProfileText } = await generateText({
      model: openai("gpt-4o-mini"),
      prompt: `PROMPT TO CREATE VOICE TONE DESCRIPTION
Purpose: Build an authentic, reusable tone-of-voice profile for an organization from the required summary & mission, plus optional website and documents.
Process (internal):
Validate any provided URL is the official site; if ambiguous or unreachable, proceed without it and note uncertainty.
Analyze each source for: linguistic features (vocab, sentence length), stylistic markers (formality, rhetorical devices), tone/attitude (e.g., hopeful, urgent), consistency/variation, audience and messaging goals.
Synthesize a profile suitable for generating on-brand copy. Stay objective; paraphrase brief evidence phrases.
Output (JSON only):
{
 "what_the_org_does": "<one sentence>",
 "linguistic_features": "<e.g., short, plain language, active voice>",
 "stylistic_markers": "<e.g., conversational, uses data + stories>",
 "tone_and_attitude": "<e.g., compassionate, pragmatic, hopeful>",
 "audience_and_goals": "<primary audiences and intent>",
 "tags": ["compassionate","inclusive","evidence-led"],
 "example_sentence": "<a sentence that fits the voice>",
 "notes": "<consistency, variations across sources, cautions>",
 "ambiguities": "<conflicts or missing info>",
 "sources_reviewed": ["${organization.website || "organization data"}"],
 "confidence": 0.0
}
Failure mode: If no authentic materials are available or the official site can't be verified and no summary/mission is provided, return a JSON object with "confidence": 0.0 and an explanation in "ambiguities"; do not infer tone

Organization Name: ${organization.name}
Organization Summary: ${organization.summary}
Mission: ${organization.mission}
Website: ${organization.website || "Not provided"}
Selected Voice Tones: ${tonesList}`,
    });
    console.log("[v0] Voice profile generated successfully");

    let voiceProfile;
    try {
      voiceProfile = JSON.parse(voiceProfileText);
      console.log("[v0] Voice profile parsed successfully");
    } catch (parseError) {
      console.log("[v0] Voice profile JSON parsing failed, using fallback");
      // Fallback voice profile if JSON parsing fails
      voiceProfile = {
        what_the_org_does: `${organization.name} ${organization.summary}`,
        linguistic_features: "Professional, clear communication",
        stylistic_markers: "Direct, results-oriented",
        tone_and_attitude: tonesList.toLowerCase(),
        audience_and_goals: "Professional stakeholders seeking solutions",
        tags: (voice?.tones || []).slice(0, 3).map((t: string) => t.toLowerCase()),
        example_sentence: `${
          organization.name
        } delivers exceptional results through ${tonesList.toLowerCase()} solutions.`,
        notes: "Based on selected voice tones and organization data",
        ambiguities: "Limited source material available",
        sources_reviewed: [organization.website || "organization data"],
        confidence: 0.7,
      };
    }

    console.log("[v0] Starting keystone message generation...");
    const { text: keystoneMessage } = await generateText({
      model: openai("gpt-4o-mini"),
      prompt: `Generate a structured Keystone story for an organisation using the user provided organisation name, webpage URLs and any given answers to questions.
First, search the web for information on the organisation. Visit any provided URLs. Afterwards, conduct a file search of the attached vector store to gather information on what constitutes an ethical and impactful story and guidelines on how to write it.
# Available Data
- Organization Name: ${organization.name}
- Organization Summary: ${organization.summary || "Not provided"}
- Mission: ${organization.mission || "Not provided"}
- Website: ${organization.website || "Not provided"}
- Voice Profile Context:
  - What they do: ${voiceProfile?.what_the_org_does || "Not provided"}
  - Linguistic features: ${voiceProfile?.linguistic_features || "Not provided"}
  - Stylistic markers: ${voiceProfile?.stylistic_markers || "Not provided"}
  - Tone and attitude: ${voiceProfile?.tone_and_attitude || "Not provided"}
  - Audience and goals: ${voiceProfile?.audience_and_goals || "Not provided"}
  - Example sentence: ${voiceProfile?.example_sentence || "Not provided"}
# Instructions
## Analyse Webpage Content
- Identify key narrative elements: the organisation’s problem, mission, solutions, stories, testimonials, and calls to action.
- Gather facts, statistics, and data to support the story.
- Determine the tone, style, and voice of the webpages.
## Write the Keystone Story
**Narrative Framework:**
*1. The Problem & Mission:*
- Describe the issue the organisation addresses with supportive data, showing the importance of their mission.
*2. The Solution and Transformations:*
- Highlight the organisation’s solutions with programs, initiatives, and supported facts.
- Showcase impact with statistics, outcomes, and transformational stories, focusing more on the stories when available.
*3. Vision and Call to Action (CTA):*
- Present the organisation’s vision.
- Provide a unique, impactful, action-oriented CTA directly tied to the shared content, avoiding generic phrases such as, “Together, we can,” “Join us,” or “We invite you to...”
## Ethical and Impactful Writing
- Use the organisation’s point of view in first person while maintaining the observed tone.
- Ensure stories are fact-based and emotionally compelling, focusing on dignity and agency.
- Simplify complex language but maintain professional tone.
- Avoid generic phrases in introductions and CTAs.
## Output Guidelines
- Include content from every shared webpage.
- Write a concise story between 290 to 330 words.
- Provide only the story; exclude commentary or titling.
## Edge Case Handling
- If no content, aside from an organisation name, has been provided, return “$insufficient”.
- If insufficient information is available to construct the Keystone story without significant fabrication, return “$insufficient”.
## Output Format
- Provide a well-structured Keystone story adhering to the above instructions.`,
    });
    console.log("[v0] Keystone message generated successfully");

    console.log("[v0] Starting two-pager generation...");
    const { text: twoPager } = await generateText({
      model: openai("gpt-4o-mini"),
      prompt: `You are an expert nonprofit copywriter and information extractor. Your task is to create a compelling, donor-friendly two-page overview for a charity or nonprofit by analyzing all available information from the user-provided website URL.
Begin by accessing and carefully reviewing the website, including its main pages, text, headlines, about and mission sections, calls to action, available stats, testimonials, and any accessible metadata. Use both explicit information and reasonable deduction to fill in gaps as needed.
Organize your process as follows:
- **Step 1: Information Extraction**
Scan all relevant sections of the website, extracting details about the mission, history, beneficiaries, activities, impact metrics, program names and details, testimonials, funding needs, branding, and contact information. Identify and note key language, statistics, and differentiators.
- **Step 2: Synthesis and Reasoning**
Reflect on the organization’s positioning, most impactful information, and what would matter most to a donor or partner. Consider how each field of the structured output can be convincingly and authentically filled from available text. Internally, plan content for each section—do not begin the final output until all required data is identified.
- **Step 3: Output Formatting**
Using your notes, generate structured content in clear, concise, donor-friendly language, aiming for maximum clarity and emotional resonance. Match the tone of an international development or social impact nonprofit as closely as possible.
Use the following JSON structure for your output:
{
"mission": "[1 sentence — concise, purpose-driven]",
"about": "[Short paragraph — founding, who they serve, where, funding, etc.]",
"problem": "[Brief description of the problem; include 2–3 stats or emotional points]",
"impact": [
"Stat or milestone 1",
"Stat or milestone 2",
"Testimonial or success quote (if available)"
],
"programs": [
"Program name: brief description",
"Program name: brief description"
],
"fundingNeeds": [
{
"title": "Opportunity name",
"amount": "$500K–$2MM",
"impact": "What this funding would unlock"
}
],
"contact": {
"website": "",
"email": "",
"phone": "",
"social": {
"facebook": "",
"twitter": "",
"linkedin": ""
},
"address": ""
},
"branding": {
"logoUrl": "",
"colors": ["#6023AE", "#10A6E6"],
"fonts": ["Euclid Flex B"]
}
}
# Output Format
Always return a single, properly structured JSON object conforming exactly to the above schema. Fill all fields with accurate, clear, concise content—using placeholders like "Not available" only where absolutely necessary. Do not include any explanations, commentary, or markdown formatting—just output the raw JSON.
# Instructions
- Do not start writing the output until you have gathered and reasoned through all available information from the website.
- Focus first on internal extraction and synthesis, then generate your answer.
- Ensure every section is clear, accurate, and consistently impactful from a donor or stakeholder perspective.
- Use placeholders for fields only if truly unavailable.
- Adhere strictly to the provided JSON structure.
# Notes
- If the website omits required information, state "Not available" for those fields.
- If possible, deduce missing details reasonably from available context.
- Remain concise (two-page equivalent total length) and avoid any extraneous content.
# Reminder
Analyze the organization’s website thoroughly, reason step-by-step, and only then fill out the structured JSON with the most compelling and accurate summary possible, using clear nonprofit language throughout.

Organization Name: ${organization.name}
Website URL: ${organization.website || "Not provided"}
Organization Summary: ${organization.summary || "Not provided"}
Mission: ${organization.mission || "Not provided"}
Voice Profile Context:
- What they do: ${voiceProfile?.what_the_org_does || "Not provided"}
- Linguistic features: ${voiceProfile?.linguistic_features || "Not provided"}
- Stylistic markers: ${voiceProfile?.stylistic_markers || "Not provided"}
- Tone and attitude: ${voiceProfile?.tone_and_attitude || "Not provided"}
- Audience and goals: ${voiceProfile?.audience_and_goals || "Not provided"}
- Example sentence: ${voiceProfile?.example_sentence || "Not provided"}`,
    });
    console.log("[v0] Two-pager generated successfully : ", twoPager);

    console.log("[v0] Starting personas generation...");
    const { text: personasText } = await generateText({
      model: openai("gpt-4o-mini"),
      prompt: `Identify 3 target personas for ${organization.name} based on their authentic voice profile:

Voice Profile Audience: ${voiceProfile.audience_and_goals}
Organization Summary: ${organization.summary}
Mission: ${organization.mission}

For each persona, provide a brief description (1 sentence) in this format:
"Role Title: Brief description of who they are and what they're seeking"

Return as a JSON array of strings.`,
    });
    console.log("[v0] Personas generated successfully");

    let personas;
    try {
      personas = JSON.parse(personasText);
      console.log("[v0] Personas parsed successfully");
    } catch (parseError) {
      console.log("[v0] Personas JSON parsing failed, using fallback");
      // Fallback personas if JSON parsing fails
      personas = [
        "Strategic Leaders: C-suite executives driving organizational transformation",
        "Innovation Managers: Directors focused on competitive advantage and growth",
        "Operations Leaders: VPs optimizing processes and performance",
      ];
    }

    const responseData = {
      success: true,
      data: {
        keystoneMessage: keystoneMessage.trim(),
        twoPager: twoPager.trim(),
        personas,
        voiceProfile, // Including voice profile in response for potential future use
      },
    };

    console.log("[v0] Content generation completed successfully");
    return NextResponse.json(responseData);
  } catch (error) {
    console.error("[v0] Content generation error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error occurred";
    console.error("[v0] Error details:", errorMessage);

    return NextResponse.json(
      {
        error: "Failed to generate content",
        details: errorMessage,
        success: false,
      },
      { status: 500 }
    );
  }
}
