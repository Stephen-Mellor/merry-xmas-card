import { stringToBase64 } from "../../../../utils/string";
import { getRequestOrigin } from "../../../../utils/url";

export async function GET({ params, request }: { params: { name: string; from: string }; request: Request }) {
	return new Response(`${getRequestOrigin(request)}?n=${stringToBase64(params.name)}&f=${stringToBase64(params.from)}`);
}
