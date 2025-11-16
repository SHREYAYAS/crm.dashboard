// Empty middleware file previously caused build error: must export a function.
// Since we don't need edge middleware right now, we simply pass requests through.
// If you later want auth or rewrites at the edge, implement logic here.
import { NextResponse } from 'next/server';

export function middleware() {
	return NextResponse.next();
}

// Limit matcher to nothing for now (optional). Remove config entirely to run on all requests.
export const config = {
	matcher: ['/__never_match__'],
};
