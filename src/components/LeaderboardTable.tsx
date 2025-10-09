import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Crown } from "lucide-react";

// Same structure as your Zustand store
interface ShockReferral {
	username: string;
	volume: number;
	tier: string;
	tierImage: string;
}

type LeaderboardPeriod = "monthly" | "weekly";

interface LeaderboardTableProps {
	period: LeaderboardPeriod;
	data?: ShockReferral[];
}

// Updated prizes
const PRIZES: Record<LeaderboardPeriod, Record<number, string | number>> = {
	monthly: {
		1: 300,
		2: 120,
		3: 60,
		4: 25,
		5: 10,
		6: 5,
		7: 5,
		8: 5,
		9: 5,
		10: 5,
	},
	weekly: { 1: "W. W. W." },
};

// Color Palette
const COLORS = {
	background: "#000101",
	primary: "#087ee9",
	accent: "#f9b91f",
	alert: "#ff2b10",
	light: "#fefde0",
};

export function LeaderboardTable({ period, data }: LeaderboardTableProps) {
	if (!data || data.length === 0) {
		return (
			<div className='py-10 italic text-center' style={{ color: COLORS.light }}>
				No leaderboard data available for {period}.
			</div>
		);
	}

	return (
		<div
			className='overflow-x-auto border-4 shadow-lg rounded-2xl'
			style={{
				borderColor: COLORS.primary,
				boxShadow: `0 0 18px ${COLORS.primary}80`,
				backgroundColor: COLORS.background,
			}}
		>
			<div className='bg-[#000101]/70 backdrop-blur-sm'>
				<Table className='min-w-full'>
					<TableHeader>
						<TableRow
							className='border-b'
							style={{ borderColor: `${COLORS.primary}66` }}
						>
							<TableHead
								className='w-16 py-3 pl-6 font-semibold tracking-wide text-left'
								style={{ color: COLORS.accent }}
							>
								Rank
							</TableHead>
							<TableHead
								className='py-3 pl-6 font-semibold tracking-wide text-left'
								style={{ color: COLORS.light }}
							>
								Player
							</TableHead>
							<TableHead
								className='py-3 pr-6 font-semibold tracking-wide text-right'
								style={{ color: COLORS.primary }}
							>
								Volume
							</TableHead>
							<TableHead
								className='py-3 pr-6 font-semibold tracking-wide text-right'
								style={{ color: COLORS.accent }}
							>
								Prize
							</TableHead>
						</TableRow>
					</TableHeader>

					<TableBody>
						{data.slice(0, 10).map((player, i) => {
							const rank = i + 1;
							const prize = PRIZES[period]?.[rank] ?? null;
							const isTop3 = rank <= 3;

							// 🛠 Safe handling for volume
							const volume = Number(player.volume);
							const displayVolume = isNaN(volume)
								? "$0.00"
								: `$${volume.toFixed(2)}`;

							return (
								<TableRow
									key={`${player.username}-${i}`}
									className='border-b cursor-default transition-colors duration-200 hover:bg-[#087ee910]'
									style={{ borderColor: `${COLORS.primary}33` }}
								>
									{/* Rank */}
									<TableCell
										className='py-3 pl-6 font-semibold text-center'
										style={{ color: COLORS.accent }}
									>
										{isTop3 ? (
											<Crown
												className={`inline-block h-5 w-5 ${
													rank === 1
														? "text-[#f9b91f]"
														: rank === 2
														? "text-[#087ee9]"
														: "text-[#ff2b10]"
												}`}
												aria-label={`Rank ${rank}`}
											/>
										) : (
											<span>{rank}</span>
										)}
									</TableCell>

									{/* Player */}
									<TableCell
										className='flex items-center gap-2 py-3 pl-6 font-medium whitespace-nowrap'
										style={{ color: COLORS.light }}
									>
										<img
											src={player.tierImage || "/default-tier.png"}
											alt={player.tier || "Tier"}
											className='w-5 h-5 rounded-full'
										/>
										{player.username}
										{player.tier && (
											<Badge
												variant='outline'
												className='ml-2 select-none'
												style={{
													color: COLORS.primary,
													borderColor: COLORS.primary,
												}}
											>
												{player.tier}
											</Badge>
										)}
									</TableCell>

									{/* Volume */}
									<TableCell
										className='py-3 pr-6 font-mono font-semibold text-right whitespace-nowrap'
										style={{ color: COLORS.primary }}
									>
										{displayVolume}
									</TableCell>

									{/* Prize */}
									<TableCell
										className='py-3 pr-6 font-semibold text-right whitespace-nowrap'
										style={{
											color: prize ? COLORS.accent : `${COLORS.light}99`,
											fontStyle: prize ? "normal" : "italic",
										}}
									>
										{prize ?? "-"}
									</TableCell>
								</TableRow>
							);
						})}
					</TableBody>
				</Table>
			</div>
		</div>
	);
}
