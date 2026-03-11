declare const GEMINI_API_KEY: string;

declare namespace process {
  const env: {
    [key: string]: string | undefined;
  };
}
