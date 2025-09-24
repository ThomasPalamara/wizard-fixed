import { type NextRequest, NextResponse } from "next/server"
import { openai } from "@ai-sdk/openai"
import { generateText } from "ai"

export async function POST(request: NextRequest) {
  try {
    console.log("[v0] Persona generation API called")
    const { organization } = await request.json()
    console.log("[v0] Request data:", { organization: organization?.name })

    if (!process.env.OPENAI_API_KEY) {
      console.error("[v0] OpenAI API key not configured")
      return NextResponse.json({ error: "OpenAI API key not configured" }, { status: 500 })
    }

    console.log("[v0] Starting detailed personas generation...")
    const { text: personasText } = await generateText({
      model: openai("gpt-4o-mini"),
      prompt: `Generate detailed target personas for the organization based on the provided information.

Organization Information:
- Name: ${organization.name}
- Summary: ${organization.summary || "Not provided"}
- Mission: ${organization.mission || "Not provided"}
- Problem: ${organization.problem || "Not provided"}
- Impact: ${organization.impact || "Not provided"}
- Website: ${organization.website || "Not provided"}

Create 2-3 distinct personas that would be relevant to this organization. For each persona, provide:
1. A reasoning section explaining why this persona is relevant
2. Detailed persona information

IMPORTANT: Return ONLY a valid JSON array with no additional text, markdown formatting, or explanations. The response must start with [ and end with ].

Format:
[
  {
    "reasoning": "Explanation of why this persona is relevant to the organization",
    "persona": {
      "name": "Persona Name",
      "demographics": "Age, location, background, etc.",
      "goals": ["Goal 1", "Goal 2", "Goal 3"],
      "challenges": ["Challenge 1", "Challenge 2", "Challenge 3"],
      "motivations": ["Motivation 1", "Motivation 2", "Motivation 3"],
      "relevant_context": ["Context 1", "Context 2", "Context 3"]
    }
  }
]`,
    })
    console.log("[v0] Raw API response:", personasText)

    let personas
    try {
      let cleanedText = personasText.trim()

      // Remove markdown code blocks if present
      if (cleanedText.startsWith("```json")) {
        cleanedText = cleanedText.replace(/^```json\s*/, "").replace(/\s*```$/, "")
      } else if (cleanedText.startsWith("```")) {
        cleanedText = cleanedText.replace(/^```\s*/, "").replace(/\s*```$/, "")
      }

      // Find the JSON array in the response
      const jsonStart = cleanedText.indexOf("[")
      const jsonEnd = cleanedText.lastIndexOf("]")

      if (jsonStart !== -1 && jsonEnd !== -1 && jsonEnd > jsonStart) {
        cleanedText = cleanedText.substring(jsonStart, jsonEnd + 1)
      }

      console.log("[v0] Cleaned text for parsing:", cleanedText)
      personas = JSON.parse(cleanedText)
      console.log("[v0] Personas parsed successfully:", personas)
    } catch (parseError) {
      console.log("[v0] Personas JSON parsing failed:", parseError)
      console.log("[v0] Using fallback personas")
      personas = [
        {
          reasoning: `Based on ${organization.name}'s mission and focus, this represents a primary stakeholder who would directly benefit from the organization's work.`,
          persona: {
            name: "Primary Beneficiary",
            demographics: `Adults aged 25-55 interested in ${organization.name}'s mission`,
            goals: ["Support meaningful causes", "Make a positive impact", "Stay informed about relevant issues"],
            challenges: ["Limited time for engagement", "Information overload", "Finding trustworthy organizations"],
            motivations: [
              "Desire to contribute to positive change",
              "Personal values alignment",
              "Community involvement",
            ],
            relevant_context: ["Active in community", "Values-driven decision making", "Seeks authentic engagement"],
          },
        },
        {
          reasoning: `This persona represents supporters and advocates who would help amplify ${organization.name}'s message and mission.`,
          persona: {
            name: "Community Advocate",
            demographics: "Engaged community members, various ages and backgrounds",
            goals: ["Raise awareness", "Build community support", "Drive meaningful action"],
            challenges: ["Reaching wider audiences", "Measuring impact", "Sustaining engagement"],
            motivations: ["Passion for the cause", "Community leadership", "Creating lasting change"],
            relevant_context: ["Social media active", "Community connections", "Influence in local networks"],
          },
        },
      ]
    }

    const responseData = {
      success: true,
      data: {
        personas,
      },
    }

    console.log("[v0] Persona generation completed successfully")
    return NextResponse.json(responseData)
  } catch (error) {
    console.error("[v0] Persona generation error:", error)
    const errorMessage = error instanceof Error ? error.message : "Unknown error occurred"
    console.error("[v0] Error details:", errorMessage)

    return NextResponse.json(
      {
        error: "Failed to generate personas",
        details: errorMessage,
        success: false,
      },
      { status: 500 },
    )
  }
}
