'use server';

/**
 * @fileOverview This file defines a Genkit flow for optimizing ad placements using AI.
 *
 * - optimizeAdPlacement - The main function that takes ad performance data and returns optimal placement suggestions.
 * - OptimizeAdPlacementInput - The input type for the optimizeAdPlacement function.
 * - OptimizeAdPlacementOutput - The return type for the optimizeAdPlacement function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdTypeSchema = z.enum(['interstitial', 'banner', 'in-page push']);

const AdPerformanceDataSchema = z.object({
  impressions: z.number().describe('Number of times the ad was displayed.'),
  clicks: z.number().describe('Number of clicks the ad received.'),
  conversions: z.number().describe('Number of conversions resulting from the ad.'),
  cost: z.number().describe('The cost of the ad campaign.'),
  adFormat: AdTypeSchema.describe('The format of the ad (interstitial, banner, in-page push).'),
  placement: z.string().describe('The current placement of the ad (e.g., website section, app screen).'),
});

const OptimizeAdPlacementInputSchema = z.object({
  adData: AdPerformanceDataSchema.array().describe('An array of ad performance data objects.'),
  overallBudget: z.number().describe('The total budget for all ads.'),
  optimizationGoals: z
    .string()
    .describe(
      'The optimization goals specified by the advertiser, e.g., maximize conversions, minimize cost per acquisition.'
    ),
});

export type OptimizeAdPlacementInput = z.infer<typeof OptimizeAdPlacementInputSchema>;

const AdPlacementSuggestionSchema = z.object({
  adFormat: AdTypeSchema.describe('The suggested ad format.'),
  placement: z.string().describe('The suggested placement for the ad.'),
  expectedImprovement: z
    .string()
    .describe('An estimate of the expected performance improvement (e.g., % increase in conversions).'),
  reasoning: z.string().describe('Explanation for why the suggested placement is optimal'),
});

const OptimizeAdPlacementOutputSchema = z.object({
  suggestions: AdPlacementSuggestionSchema.array().describe('An array of ad placement suggestions.'),
  summary: z.string().describe('A summary of the analysis and recommendations.'),
});

export type OptimizeAdPlacementOutput = z.infer<typeof OptimizeAdPlacementOutputSchema>;

export async function optimizeAdPlacement(
  input: OptimizeAdPlacementInput
): Promise<OptimizeAdPlacementOutput> {
  return optimizeAdPlacementFlow(input);
}

const optimizeAdPlacementPrompt = ai.definePrompt({
  name: 'optimizeAdPlacementPrompt',
  input: {schema: OptimizeAdPlacementInputSchema},
  output: {schema: OptimizeAdPlacementOutputSchema},
  prompt: `You are an expert in ad placement optimization. Analyze the provided ad performance data and suggest optimal placements and ad formats to maximize the impact, given the overall budget and optimization goals.

Ad Performance Data:
{{#each adData}}
  - Format: {{this.adFormat}}, Placement: {{this.placement}}, Impressions: {{this.impressions}}, Clicks: {{this.clicks}}, Conversions: {{this.conversions}}, Cost: {{this.cost}}
{{/each}}

Overall Budget: {{{overallBudget}}}
Optimization Goals: {{{optimizationGoals}}}

Based on this information, provide specific ad placement and format suggestions, along with a reasoning for each suggestion and estimate on the expected improvement.  Also include a summary.

Output should be valid JSON matching the schema: ${JSON.stringify(
    OptimizeAdPlacementOutputSchema.describe(
      'The output should be valid JSON matching this schema.  The suggestions should be a list of placements and ad formats and the reasoning behind the choice.'
    )
  )}`,
});

const optimizeAdPlacementFlow = ai.defineFlow(
  {
    name: 'optimizeAdPlacementFlow',
    inputSchema: OptimizeAdPlacementInputSchema,
    outputSchema: OptimizeAdPlacementOutputSchema,
  },
  async input => {
    const {output} = await optimizeAdPlacementPrompt(input);
    return output!;
  }
);
