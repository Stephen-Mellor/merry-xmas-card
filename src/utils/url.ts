export function getRequestOrigin(request: Request): string {
	const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
	const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();

	if (forwardedHost) {
		return `${forwardedProto === "http" ? "http" : "https"}://${forwardedHost}`;
	}

	return new URL(request.url).origin;
}
