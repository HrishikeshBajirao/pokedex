export function cleanInput(input: string): string[] {
    const words = input
        .trim()
        .split(" ")
        .filter((word) => word.length !== 0)
        .map((word) => word.toLowerCase().trim());
    return words;
}