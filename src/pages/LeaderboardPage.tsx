import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useShockStore } from "@/store/useShockStore";
import {
	Crown,
	Info,
	Loader2,
	Trophy,
	Award,
	Medal,
	Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import { Alert, AlertDescription } from "@/components/ui/alert";
import GraphicalBackground from "@/components/GraphicalBackground";
import { useAuthStore } from "@/store/useAuthStore";

const COLORS = {
	background: "#000101",
	primary: "#087ee9",
	accent: "#f9b91f",
	alert: "#ff2b10",
	light: "#fefde0",
};

function LeaderboardPage() {
	const { referrals, fetchReferrals, loading, error } = useShockStore();
	const { user } = useAuthStore();

	const [timeLeft, setTimeLeft] = useState<string>("");
	

	useEffect(() => {
		fetchReferrals();
	}, [fetchReferrals]);

	// Countdown timer
	useEffect(() => {
		const now = new Date();
		const end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
		const interval = setInterval(() => {
			const diff = end.getTime() - Date.now();
			if (diff <= 0) return setTimeLeft("This leaderboard period has ended.");
			const d = Math.floor(diff / (1000 * 60 * 60 * 24));
			const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
			const m = Math.floor((diff / (1000 * 60)) % 60);
			const s = Math.floor((diff / 1000) % 60);
			setTimeLeft(`${d}d ${h}h ${m}m ${s}s remaining`);
		}, 1000);
		return () => clearInterval(interval);
	}, []);

	

	return (
		<div
			className='relative flex flex-col min-h-screen'
			style={{ color: COLORS.light }}
		>
			<GraphicalBackground />
			<Navbar />

			<main className='container relative z-10 flex-grow max-w-6xl px-6 py-12 mx-auto'>
				{/* Header */}
				<div className='flex flex-col items-center justify-between gap-4 mb-10 sm:flex-row'>
					<div
						className='flex items-center gap-3'
						style={{ color: COLORS.primary }}
					>
						<Crown className='w-7 h-7' />
						<h1 className='text-3xl font-extrabold tracking-tight'>
							Yeet Referrals Leaderboard
						</h1>
					</div>

					<TooltipProvider>
						<Tooltip>
							<TooltipTrigger asChild>
								<button
									className='flex items-center gap-1 text-sm font-semibold transition-colors'
									style={{ color: COLORS.accent }}
								>
									<Info className='w-5 h-5' /> How It Works
								</button>
							</TooltipTrigger>
							<TooltipContent
								className='max-w-xs p-3 text-sm border rounded-md shadow-lg'
								style={{
									backgroundColor: COLORS.background,
									borderColor: COLORS.primary,
									color: COLORS.light,
								}}
							>
								This leaderboard shows top Yeet affiliate users ranked by total
								<span style={{ color: COLORS.accent }}> volume wagered</span>.
							</TooltipContent>
						</Tooltip>
					</TooltipProvider>
				</div>

				{/* Error */}
				{error && (
					<Alert
						variant='destructive'
						className='mb-8 shadow-md'
						style={{
							backgroundColor: `${COLORS.alert}30`,
							borderColor: COLORS.alert,
							color: COLORS.light,
						}}
					>
						<AlertDescription>
							Failed to load leaderboard: {error}
						</AlertDescription>
					</Alert>
				)}

				{/* Reward Cards */}
				<section className='mb-12'>
					<h2
						className='mb-8 text-3xl font-bold tracking-wide text-center'
						style={{ color: COLORS.accent }}
					>
						Top Players
					</h2>

					<div className='grid grid-cols-1 gap-8 md:grid-cols-3'>
						{referrals.length >= 3 ? (
							<>
								<RewardCard
									position='2nd Place'
									reward='$100'
									player={referrals[1]}
									icon={<Award className='text-[#087ee9] w-9 h-9' />}
								/>
								<RewardCard
									position='1st Place'
									reward='$150'
									player={referrals[0]}
									icon={<Trophy className='w-10 h-10 text-[#f9b91f]' />}
								/>
								<RewardCard
									position='3rd Place'
									reward='$50'
									player={referrals[2]}
									icon={<Medal className='w-8 h-8 text-[#ff2b10]' />}
								/>
							</>
						) : (
							<p className='col-span-3 italic text-center text-gray-400'>
								No referral data available
							</p>
						)}
					</div>
				</section>

				{/* Leaderboard Table */}
				<section>
					<div className='flex flex-col items-center justify-center mb-6'>
						<h2
							className='inline-block px-8 py-2 text-2xl font-semibold text-center border-2 rounded-md'
							style={{ borderColor: COLORS.primary, color: COLORS.primary }}
						>
							Referral Leaderboard
						</h2>
						<p
							className='mt-1 text-sm select-none'
							style={{ color: COLORS.primary }}
						>
							{timeLeft}
						</p>
					</div>

					{loading ? (
						<div className='flex items-center justify-center h-52'>
							<Loader2
								className='w-10 h-10 animate-spin'
								style={{ color: COLORS.primary }}
							/>
						</div>
					) : (
						<LeaderboardTableInline
							data={referrals.map((r, i) => ({
								rank: i + 1,
								username: r.username,
								wagerAmount: r.volume,
								tier: r.tier,
								tierImage: r.tierImage,
							}))}
						/>
					)}

					
				</section>
			</main>

			<Footer />
		</div>
	);
}

// ---------------- LEADERBOARD TABLE INLINE ----------------
interface InlineTableProps {
	data: {
		rank: number;
		username: string;
		wagerAmount: number;
		tier: string;
		tierImage: string;
	}[];
}

function LeaderboardTableInline({ data }: InlineTableProps) {
	if (!data.length)
		return (
			<p className='mt-6 italic text-center text-gray-400'>
				No leaderboard data available.
			</p>
		);

	return (
		<div className='overflow-x-auto rounded-lg border border-[#087ee9]/40'>
			<table className='w-full text-sm text-left border-collapse'>
				<thead
					className='text-xs tracking-wide uppercase'
					style={{
						backgroundColor: "#001426",
						color: "#f9b91f",
					}}
				>
					<tr>
						<th className='px-4 py-3'>Rank</th>
						<th className='px-4 py-3'>Username</th>
						<th className='px-4 py-3'>Tier</th>
						<th className='px-4 py-3 text-right'>Volume</th>
					</tr>
				</thead>
				<tbody>
					{data.map((p, i) => (
						<tr
							key={p.rank}
							className={`transition-colors ${
								i % 2 === 0 ? "bg-[#000814]" : "bg-[#001426]"
							} hover:bg-[#012d5a]/60`}
						>
							<td className='px-4 py-3 font-semibold text-[#087ee9]'>
								#{p.rank}
							</td>
							<td className='px-4 py-3 font-medium'>{p.username}</td>
							<td className='flex items-center gap-2 px-4 py-3'>
								<img src={p.tierImage} alt={p.tier} className='w-5 h-5' />
								<span>{p.tier}</span>
							</td>
							<td
								className='px-4 py-3 font-semibold text-right'
								style={{ color: "#f9b91f" }}
							>
								${p.wagerAmount?.toLocaleString() ?? 0}
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

// ---------------- REWARD CARD ----------------
interface RewardCardProps {
	position: string;
	reward: string;
	player?: {
		username: string;
		volume: number;
		tier: string;
		tierImage: string;
	};
	icon?: React.ReactNode;
}

function RewardCard({ position, reward, player, icon }: RewardCardProps) {
	return (
		<div
			className='flex flex-col h-full overflow-hidden rounded-xl shadow-lg border transition-transform hover:scale-[1.02]'
			style={{
				borderColor: "#087ee9",
				backgroundColor: "#001426",
				color: "#fefde0",
			}}
		>
			<div className='flex flex-col items-center flex-grow p-6 text-center'>
				<div className='mb-5'>{icon}</div>
				<h3
					className='mb-3 text-xl font-bold tracking-wide'
					style={{ color: "#087ee9" }}
				>
					{position}
				</h3>

				{player ? (
					<>
						<p className='text-lg font-semibold' style={{ color: "#f9b91f" }}>
							{player.username}
						</p>
						<p className='text-lg font-medium' style={{ color: "#fefde0" }}>
							$ {player.volume.toLocaleString()}
						</p>
						<img
							src={player.tierImage}
							alt={player.tier}
							className='w-8 h-8 mt-2'
						/>
						<p className='mt-1 text-sm'>{player.tier}</p>
					</>
				) : (
					<p className='text-lg font-medium'>{reward}</p>
				)}
			</div>
		</div>
	);
}

export default LeaderboardPage;
