declare module "cloudflare:workers" {
  interface PortfolioD1Result {
    results: unknown[];
  }
  interface PortfolioD1Statement {
    bind(...values: unknown[]): PortfolioD1Statement;
    run(): Promise<PortfolioD1Result>;
  }
  interface PortfolioD1Database {
    prepare(query: string): PortfolioD1Statement;
    batch(statements: PortfolioD1Statement[]): Promise<PortfolioD1Result[]>;
  }
  export const env: { DB?: PortfolioD1Database };
}