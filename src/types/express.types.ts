import { Request } from "express";

export type TypedRequestBody<T> = Request<{}, {}, T>;

export type TypedRequestParams<T> = Request<T, {}, {}>;