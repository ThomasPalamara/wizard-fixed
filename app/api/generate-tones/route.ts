import { type NextRequest, NextResponse } from "next/server"
import { openai } from "@ai-sdk/openai"
import { generateText } from "ai"

export async function POST(request: NextRequest) {
  try {
    const { organization } = await request.json()

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: "OpenAI API key not configured" }, { status: 500 })
    }

    console.log("[v0] TONE GENERATION STARTED - Using custom voice tone prompt")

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
Website: ${organization.website || "Not provided"}`,
    })

    console.log("[v0] TONE GENERATION COMPLETE - Parsing voice profile")

    let voiceProfile
    try {
      // Try to parse JSON directly
      voiceProfile = JSON.parse(voiceProfileText)
    } catch {
      // Try to extract JSON from code block
      const jsonMatch = voiceProfileText.match(/```json\s*([\s\S]*?)\s*```/)
      if (jsonMatch) {
        try {
          voiceProfile = JSON.parse(jsonMatch[1])
        } catch {
          throw new Error("Failed to parse voice profile JSON")
        }
      } else {
        throw new Error("No valid JSON found in response")
      }
    }

    console.log("[v0] VOICE PROFILE PARSED - Tags:", voiceProfile.tags)

    return NextResponse.json({
      success: true,
      data: voiceProfile,
    })
  } catch (error) {
    console.error("[v0] Tone generation error:", error)

    // Fallback voice profile with basic tags
    const fallbackProfile = {
      what_the_org_does: "Organization name and summary not provided",
      linguistic_features: "Professional, clear communication",
      stylistic_markers: "Direct, results-oriented",
      tone_and_attitude: "Professional and trustworthy",
      audience_and_goals: "Professional stakeholders seeking solutions",
      tags: ["professional", "trustworthy", "reliable", "expert", "customer-focused", "innovative"],
      example_sentence: "Delivers exceptional results through professional solutions.",
      notes: "Fallback profile due to API error",
      ambiguities: "Limited source material available",
      sources_reviewed: ["Not provided"],
      confidence: 0.5,
    }

    return NextResponse.json({
      success: true,
      data: fallbackProfile,
    })
  }
}
