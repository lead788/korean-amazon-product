export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface GetAmazonProductInput {
	/** 아마존 상품 주소 (/dp/ASIN 형식, url 또는 asin 중 하나 필수) */
	url?: string;
	/** ASIN 10자리 영문 대문자·숫자 (미국 아마존 기준). 예: B0BDHWDR12 */
	asin?: string;
}
/** 아마존 상품 정보 조회 */
export function getAmazonProduct(input: GetAmazonProductInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	getAmazonProduct(input: GetAmazonProductInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof getAmazonProduct;
export default main;
