import { components, operations, paths } from "@its-arati/dermascan-api-definitions-ts/dermascan.v1";

export type RequestBody<OpName extends keyof operations> = operations[OpName]['requestBody'];
export type RequestParams<OpName extends keyof operations> = operations[OpName]['parameters'];

export type RequestQueryParams<OpName extends keyof operations> = operations[OpName]['parameters']['query'];
export type RequestPathParams<OpName extends keyof operations> = operations[OpName]['parameters']['path'];
export type RequestHeaders<OpName extends keyof operations> = operations[OpName]['parameters']['header'];

export type ResponseBody<OpName extends keyof operations> = operations[OpName]['responses'];

export type APIEndpointNames = keyof paths;