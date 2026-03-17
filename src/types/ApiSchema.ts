import type { ZodObject, ZodRawShape } from "zod";

/**
 * Schema for defining API request and response structures.
 * `req` - null if the API does not expect any request parameters or body, otherwise an object containing optional `params` and `body` schemas.
 * `res` - null if the API does not return any response body, otherwise a Zod object schema defining the structure of the response.
 */
export type ApiSchema = {
	req: {
		params?: ZodObject<ZodRawShape>;
		body?: ZodObject<ZodRawShape>;
	} | null;
	res: ZodObject<ZodRawShape> | null;
};
