/**
 * Encode Decode Util
 *
 * Jeong SeungJin
 */
export class EncodeUtil{
  
  constructor() { }

  public async blobToBase64(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader;
      reader.onerror = reject;
      reader.onload = () => {
          resolve(reader.result as string);
      };
      reader.readAsDataURL(blob);
    });
  }

  public async base64ToBlob(enStr: string): Promise<Blob> {
    // const base64Response = await fetch(`data:application/pdf;base64,${enStr}`);
    const base64Response = await fetch(enStr);
    const blob = await base64Response.blob();
    return blob;
  }

  public static stringToBase64(source: string): string {
    return window.btoa(source);
  }

  public static base64ToString(enStr: string): string {
    return window.atob(enStr);
  }

}
