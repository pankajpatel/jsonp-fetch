export interface Window {
  [key: string]: ((data: any) => void) | any;
}
