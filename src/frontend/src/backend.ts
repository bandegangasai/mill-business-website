// Stub backend - this app uses localStorage for all data
import { HttpAgent } from "@icp-sdk/core/agent";

export interface backendInterface {
  _initializeAccessControlWithSecret(token: string): Promise<void>;
}

export interface CreateActorOptions {
  agentOptions?: {
    identity?: import("@icp-sdk/core/agent").Identity | Promise<import("@icp-sdk/core/agent").Identity>;
  };
  agent?: HttpAgent;
  processError?: (e: unknown) => never;
}

export class ExternalBlob {
  static fromURL(url: string): ExternalBlob {
    const blob = new ExternalBlob();
    blob._url = url;
    return blob;
  }

  private _url = "";
  onProgress?: (progress: number) => void;

  async getBytes(): Promise<Uint8Array> {
    const res = await fetch(this._url);
    return new Uint8Array(await res.arrayBuffer());
  }
}

export async function createActor(
  _canisterId: string,
  _uploadFile: (file: ExternalBlob) => Promise<Uint8Array>,
  _downloadFile: (bytes: Uint8Array) => Promise<ExternalBlob>,
  _options?: CreateActorOptions,
): Promise<backendInterface> {
  return {
    async _initializeAccessControlWithSecret(_token: string): Promise<void> {},
  };
}
