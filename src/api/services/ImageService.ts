/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ImagePageResponse } from '../models/ImagePageResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class ImageService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * Get all image with pagination
   * @returns ImagePageResponse List images
   * @throws ApiError
   */
  public getImages(): CancelablePromise<ImagePageResponse> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/images',
    });
  }
  /**
   * Delete image
   * @param id
   * @returns any Image deleted
   * @throws ApiError
   */
  public deleteImages(id?: number): CancelablePromise<any> {
    return this.httpRequest.request({
      method: 'DELETE',
      url: '/images/{id}',
      path: {
        id: id,
      },
    });
  }
}
