declare global {
  namespace JSX {
    type ElementType =
      | keyof JSX.IntrinsicElements
      | ((props: any) => Promise<ReactNode> | React.ReactNode);
  }
}

declare module "*.css" {
  const content: Record<string, string>;
  export default content;
}
