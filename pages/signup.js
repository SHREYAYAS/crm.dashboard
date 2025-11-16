import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';

export default function Signup() {
	const { signup } = useAuth();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [loading, setLoading] = useState(false);

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		try {
			await signup(email.trim(), password);
		} finally {
			setLoading(false);
		}
	};

	return (
		<>
			<Head>
				<title>Sign Up - CRM Dashboard</title>
			</Head>
			<div className="flex min-h-screen items-center justify-center bg-gray-100">
				<div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
					<h1 className="text-3xl font-bold text-center text-gray-900">Create Account</h1>
					<form className="space-y-6" onSubmit={handleSubmit}>
						<div>
							<label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
							<input
								id="email"
								name="email"
								type="email"
								autoComplete="email"
								placeholder="you@example.com"
								required
								className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
							/>
						</div>

						<div>
							<label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
							<input
								id="password"
								name="password"
								type="password"
								autoComplete="new-password"
								placeholder="Create a password"
								required
								className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
							/>
						</div>

						<div>
							<button
								type="submit"
								disabled={loading}
								className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
							>
								{loading ? 'Creating...' : 'Create account'}
							</button>
						</div>
					</form>

					<p className="text-sm text-center text-gray-500">
						Already have an account?{' '}
						<Link href="/login" className="text-blue-600 hover:underline">Sign in</Link>
					</p>
				</div>
			</div>
		</>
	);
}

