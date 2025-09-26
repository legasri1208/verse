'use server';

import { incorporateKeywordInLine } from '@/ai/flows/incorporate-keyword-in-line';
import { generatePoemLine } from '@/ai/flows/generate-poem-line';
import {toast} from "@/hooks/use-toast";

export async function getPoemLine(keyword?: string): Promise<string> {
    try {
        if (keyword && keyword.trim() !== '') {
            const result = await incorporateKeywordInLine({ keyword });
            return result.line;
        } else {
            const result = await generatePoemLine({});
            return result.line;
        }
    } catch (error) {
        console.error("Error generating poem line:", error);
        // This is a server component, so we can't directly use the toast hook here.
        // We'll return an error message that the client can display.
        return "The muses are resting. Please try again later.";
    }
}
