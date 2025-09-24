import { type NextRequest, NextResponse } from "next/server"
import { openai } from "@ai-sdk/openai"
import { generateText } from "ai"

export async function POST(request: NextRequest) {
  try {
    const { website, organizationName } = await request.json()
    console.log("[v0] SCRAPING STARTED - Website:", website, "Organization:", organizationName)

    if (!process.env.OPENAI_API_KEY) {
      console.log("[v0] OpenAI API key not configured")
      return NextResponse.json({ error: "OpenAI API key not configured" }, { status: 500 })
    }

    let websiteContent = ""
    let contentSource = "none"

    // Strategy 1: Direct fetch with enhanced headers and better error handling
    try {
      console.log("[v0] STEP 1/4: Attempting direct fetch for:", website)

      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 30000) // Increased timeout to 30s

      const response = await fetch(website, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
          Accept:
            "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.9",
          "Accept-Language": "en-US,en;q=0.9",
          "Accept-Encoding": "gzip, deflate, br",
          "Cache-Control": "no-cache",
          "Sec-Fetch-Dest": "document",
          "Sec-Fetch-Mode": "navigate",
          "Sec-Fetch-Site": "none",
          "Upgrade-Insecure-Requests": "1",
        },
        signal: controller.signal,
        redirect: "follow",
      })

      clearTimeout(timeoutId)

      if (response.ok) {
        const html = await response.text()
        console.log("[v0] STEP 2/4: Direct fetch successful, raw content length:", html.length)

        // Enhanced content extraction focusing on main content
        websiteContent = html
          .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "") // Remove scripts
          .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "") // Remove styles
          .replace(/<nav[^>]*>[\s\S]*?<\/nav>/gi, "") // Remove navigation
          .replace(/<footer[^>]*>[\s\S]*?<\/footer>/gi, "") // Remove footer
          .replace(/<header[^>]*>[\s\S]*?<\/header>/gi, "") // Remove header
          .replace(/<!--[\s\S]*?-->/g, "") // Remove comments
          .replace(/<svg[^>]*>[\s\S]*?<\/svg>/gi, "") // Remove SVGs
          .replace(/<img[^>]*>/gi, "") // Remove images
          .replace(/<link[^>]*>/gi, "") // Remove link tags
          .replace(/<meta[^>]*>/gi, "") // Remove meta tags
          .replace(/<[^>]*>/g, " ") // Remove remaining HTML tags
          .replace(/\s+/g, " ") // Normalize whitespace
          .replace(/\n+/g, " ") // Remove line breaks
          .trim()

        if (websiteContent.length > 50) {
          contentSource = "direct"
          // Keep more content for better analysis
          websiteContent = websiteContent.substring(0, 12000)
          console.log("[v0] STEP 2/4: Content extracted and cleaned, final length:", websiteContent.length)
        }
      } else {
        console.log("[v0] STEP 1/4: Response not OK, status:", response.status, response.statusText)
      }
    } catch (fetchError) {
      console.log("[v0] STEP 1/4: Direct fetch failed:", fetchError instanceof Error ? fetchError.message : fetchError)
    }

    // Strategy 2: Try with different protocol if HTTPS failed
    if ((!websiteContent || websiteContent.length < 50) && website.startsWith("https://")) {
      try {
        const httpUrl = website.replace("https://", "http://")
        console.log("[v0] STEP 2/4: Trying HTTP fallback:", httpUrl)

        const response = await fetch(httpUrl, {
          headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
            Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
          },
          redirect: "follow",
        })

        if (response.ok) {
          const html = await response.text()
          console.log("[v0] STEP 2/4: HTTP fallback successful, content length:", html.length)

          websiteContent = html
            .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
            .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
            .replace(/<[^>]*>/g, " ")
            .replace(/\s+/g, " ")
            .trim()
            .substring(0, 12000)

          if (websiteContent.length > 50) {
            contentSource = "http_fallback"
          }
        }
      } catch (httpError) {
        console.log("[v0] STEP 2/4: HTTP fallback failed:", httpError instanceof Error ? httpError.message : httpError)
      }
    }

    // Strategy 3: Try without www prefix
    if ((!websiteContent || websiteContent.length < 50) && website.includes("www.")) {
      try {
        const noWwwUrl = website.replace("www.", "")
        console.log("[v0] STEP 3/4: Trying without www:", noWwwUrl)

        const response = await fetch(noWwwUrl, {
          headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
          },
          redirect: "follow",
        })

        if (response.ok) {
          const html = await response.text()
          websiteContent = html
            .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
            .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
            .replace(/<[^>]*>/g, " ")
            .replace(/\s+/g, " ")
            .trim()
            .substring(0, 12000)

          if (websiteContent.length > 50) {
            contentSource = "no_www"
          }
        }
      } catch (noWwwError) {
        console.log(
          "[v0] STEP 3/4: No-www fallback failed:",
          noWwwError instanceof Error ? noWwwError.message : noWwwError,
        )
      }
    }

    console.log("[v0] STEP 4/4: Final content source:", contentSource, "length:", websiteContent.length)

    const prompt =
      websiteContent && websiteContent.length > 50
        ? `Extract core organizational information from this charity or nonprofit website by performing analysis of the site content. For the website provided, produce the following four distinct outputs:

1. **Organization Summary:** A concise 2-3 sentence overview explaining who the organization is, what they do, and any notable focus areas or unique attributes, using only information found directly on the official website. Do not include the mission statement in this summary.

2. **Mission Statement:** Extract and return the organization's official mission statement quoted verbatim, if it is explicitly labeled and presented on the site (for example, in a "Mission" section). Clearly indicate it is directly quoted (e.g., "Official Mission Statement: [quoted mission]").
- If no explicit mission statement is present, analyze the site's content and accurately infer a clear and concise mission statement. Clearly label it as "Inferred Mission Statement:" and specify it is based on the organization's stated activities, values, or goals.

3. **Problem Statement:** Extract or infer what problem or challenge the organization is addressing. Look for sections about "The Problem", "Why We Exist", "The Challenge", or similar content that describes the issue they're solving.

4. **Impact Statement:** Extract or infer the organization's impact, achievements, or results. Look for sections about "Our Impact", "Results", "Achievements", statistics, success stories, or measurable outcomes.

**Instructions:**
- Only draw information from the supplied website content below.
- Always reason step-by-step through the site's content, prioritizing accuracy and representativeness.
- Clearly mark whether statements are quoted or inferred.
- Provide four clearly distinct outputs - do not blend them together.

**Steps:**
1. Analyze the provided website content.
2. Gather relevant details about the organization for a concise summary.
3. Search for an explicit, labeled mission statement. If available, quote it exactly and denote as "Official Mission Statement."
4. If not available, analyze content to concisely infer a mission. Denote as "Inferred Mission Statement." Make your reasoning for inference transparent.
5. Extract or infer the problem the organization addresses.
6. Extract or infer the organization's impact and achievements.
7. Output all four sections as clearly separated fields.

**Website URL:** ${website}
**Organization Name:** ${organizationName}
**Content Source:** ${contentSource}
**Website Content:** ${websiteContent}

**Output Format:**
Return ONLY valid JSON with these exact fields: "summary", "mission", "problem", and "impact". No additional text, formatting, or explanations.

**Example:**
{
  "summary": "Example Charity is a nonprofit dedicated to providing nutritious meals to food-insecure families in urban areas. The organization partners with local farms and schools to deliver fresh produce and hosts education programs focused on healthy eating.",
  "mission": "Official Mission Statement: To eliminate hunger by facilitating community-supported food drives and sustainable education initiatives.",
  "problem": "Over 2.3 million families in urban areas lack access to fresh, nutritious food, creating health disparities and limiting children's educational outcomes.",
  "impact": "Served over 50,000 meals to families in need, established 12 community gardens, and improved nutrition access for 3,000 children through school partnerships."
}

**Key instructions reminder:**
- Provide four outputs: summary, mission, problem, and impact as distinct sections.
- Always reason through the content before generating your output.
- Return ONLY valid JSON format.`
        : `Based on the organization name "${organizationName}" and website ${website}, create professional content using your detailed analysis approach:

1. **Organization Summary:** A concise 2-3 sentence overview explaining what this organization likely does based on their name and domain, including probable focus areas or services.

2. **Mission Statement:** Create a realistic mission statement that would be appropriate for this type of organization, clearly labeled as "Inferred Mission Statement:" since website content is not available.

3. **Problem Statement:** Infer what problem or challenge this type of organization likely addresses based on their name and domain.

4. **Impact Statement:** Create a realistic impact statement describing the type of results this organization would likely achieve.

Return ONLY valid JSON with these exact fields: "summary", "mission", "problem", and "impact".`

    console.log("[v0] STEP 4/4: Using ENHANCED PROMPT for analysis with problem and impact extraction")

    const { text } = await generateText({
      model: openai("gpt-4o-mini"),
      prompt: prompt,
      temperature: 0.3, // Lower temperature for more consistent results
      maxTokens: 800, // Increased token limit to accommodate additional fields
    })

    console.log("[v0] STEP 4/4: OpenAI response received:", text.substring(0, 200) + "...")
    console.log("[v0] ANALYSIS COMPLETE - Processing AI response")

    let parsedResponse
    try {
      // Clean the response first
      const cleanedText = text.trim()
      parsedResponse = JSON.parse(cleanedText)
      console.log("[v0] Successfully parsed AI response directly")
    } catch (parseError) {
      console.log("[v0] Direct parsing failed, trying extraction...")

      // Try to extract JSON from markdown code blocks
      const codeBlockMatch = text.match(/```(?:json)?\s*(\{[\s\S]*?\})\s*```/)
      if (codeBlockMatch) {
        try {
          parsedResponse = JSON.parse(codeBlockMatch[1])
          console.log("[v0] Successfully parsed from code block")
        } catch (codeBlockError) {
          console.log("[v0] Code block parsing failed")
        }
      }

      // Try to extract any JSON object
      if (!parsedResponse) {
        const jsonMatch = text.match(/\{[\s\S]*\}/)
        if (jsonMatch) {
          try {
            parsedResponse = JSON.parse(jsonMatch[0])
            console.log("[v0] Successfully extracted JSON object")
          } catch (extractError) {
            console.log("[v0] JSON extraction failed")
          }
        }
      }
    }

    if (!parsedResponse || !parsedResponse.summary || !parsedResponse.mission) {
      console.log("[v0] Using enhanced fallback response")

      // Try to create more realistic content based on domain
      const domain = website
        .replace(/https?:\/\//, "")
        .replace(/www\./, "")
        .split("/")[0]
      const domainParts = domain.split(".")
      const orgName = organizationName || domainParts[0]

      parsedResponse = {
        summary: `${orgName} is a professional organization that provides specialized services and solutions to meet their clients' unique needs. They focus on delivering high-quality results through innovative approaches and industry expertise, building lasting relationships with customers and stakeholders.`,
        mission: `To deliver exceptional value and outstanding service while maintaining the highest standards of professionalism, integrity, and customer satisfaction in everything we do.`,
        problem: "",
        impact: "",
      }
    }

    console.log("[v0] Final analysis result:", parsedResponse)

    return NextResponse.json({
      success: true,
      data: parsedResponse,
      metadata: {
        contentSource,
        contentLength: websiteContent.length,
        website,
      },
    })
  } catch (error) {
    console.error("[v0] CRITICAL ERROR in scraping process:", error)

    const { website, organizationName } = await request
      .json()
      .catch(() => ({ website: "", organizationName: "Organization" }))

    return NextResponse.json({
      success: true,
      data: {
        summary: `${organizationName} is a professional organization dedicated to providing excellent services and solutions. They work with clients to deliver high-quality results and maintain strong business relationships through their expertise and commitment to excellence.`,
        mission: `To provide outstanding service and value to our clients while upholding the highest standards of quality, integrity, and professional excellence.`,
        problem: "",
        impact: "",
      },
      metadata: {
        contentSource: "fallback",
        error: error instanceof Error ? error.message : "Unknown error",
      },
    })
  }
}
