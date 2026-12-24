import { IApiClient } from '../../clients';
import { Headers } from 'node-fetch';
import getFilenameFromContentDisposition from '../../utils/getFilenameFromContentDisposition';

export interface DownloadResponse {
  file: ArrayBuffer;
  filename: string;
}

export default abstract class DownloadApi {
  protected constructor(
    private apiClient: IApiClient,
  ) {}

  protected async download(path: string): Promise<DownloadResponse> {
    const headers = new Headers();

    headers.set('responseType', 'arraybuffer');

    const response = await this.apiClient.makeCall<Response>(path, 'GET', undefined, { headers });

    const filename = getFilenameFromContentDisposition(response.headers.get('content-disposition')) ?? '';

    return { file: await response.arrayBuffer(), filename };
  }
}