import { Button } from "@/components/ui/button";
import { Clock, Users, Gift } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export type GiveawayStatus = "active" | "completed" | "upcoming";

const COLORS = {
	primary: "#EA6D0C",
	accent: "#FFB84C",
	dark: "#1E1E1E",
	light: "#F5E6D0",
};

interface GiveawayCardProps {
	id: string;
	title: string;
	prize: string;
	endTime: string;
	participants: number;
	maxParticipants?: number;
	status: GiveawayStatus;
	isEntered?: boolean;
	onEnter?: (id: string) => void;
}

export function GiveawayCard({
	id,
	title,
	prize,
	endTime,
	participants,
	maxParticipants = 100,
	status,
	isEntered = false,
	onEnter,
}: GiveawayCardProps) {
	const participationPercentage = Math.min(
		100,
		Math.floor((participants / maxParticipants) * 100)
	);

	return (
		<div
			className='overflow-hidden border rounded-lg'
			style={{
				borderColor: COLORS.primary,
				backgroundColor: COLORS.dark,
			}}
		>
			{/* Accent top bar */}
			<div
				className='h-3'
				style={{
					background: `linear-gradient(to right, ${COLORS.primary}, ${COLORS.accent})`,
				}}
			/>

			<div className='p-5' style={{ color: COLORS.light }}>
				<div className='flex items-start justify-between'>
					<h3 className='text-lg font-bold' style={{ color: COLORS.primary }}>
						{title}
					</h3>
					<StatusPill status={status} />
				</div>

				<div className='flex items-center gap-2 mt-4'>
					<Gift className='w-5 h-5' style={{ color: COLORS.accent }} />
					<span className='text-lg font-semibold'>{prize}</span>
				</div>

				<div className='mt-4 space-y-3'>
					<div
						className='flex justify-between text-sm'
						style={{ color: COLORS.light }}
					>
						<div className='flex items-center gap-1.5'>
							<Users className='w-4 h-4' />
							<span>{participants} participants</span>
						</div>
						<div className='flex items-center gap-1.5'>
							<Clock className='w-4 h-4' />
							<span>{endTime}</span>
						</div>
					</div>

					<Progress
						value={participationPercentage}
						className='h-2'
						style={{
							backgroundColor: "#333",
						}}
						color={COLORS.primary}
					/>

					<div className='text-xs text-right' style={{ color: COLORS.accent }}>
						{participants} / {maxParticipants} entries
					</div>
				</div>

				<div className='mt-4'>
					{status === "active" && !isEntered && (
						<Button
							className='w-full font-semibold'
							style={{
								backgroundColor: COLORS.primary,
								color: COLORS.dark,
							}}
							onClick={() => onEnter && onEnter(id)}
						>
							Enter Giveaway
						</Button>
					)}

					{status === "active" && isEntered && (
						<Button
							variant='outline'
							className='w-full font-semibold'
							style={{
								borderColor: COLORS.primary,
								color: COLORS.primary,
								backgroundColor: "transparent",
							}}
							disabled
						>
							Entered
						</Button>
					)}

					{status === "completed" && (
						<Button
							variant='outline'
							className='w-full'
							style={{
								borderColor: COLORS.accent,
								color: COLORS.accent,
								backgroundColor: "transparent",
							}}
							disabled
						>
							Giveaway Ended
						</Button>
					)}

					{status === "upcoming" && (
						<Button
							variant='outline'
							className='w-full'
							style={{
								borderColor: COLORS.light,
								color: COLORS.light,
								backgroundColor: "transparent",
							}}
							disabled
						>
							Coming Soon
						</Button>
					)}
				</div>
			</div>
		</div>
	);
}

function StatusPill({ status }: { status: GiveawayStatus }) {
	const COLORS = {
		active: "#EA6D0C",
		completed: "#FFB84C",
		upcoming: "#F5E6D0",
	};

	const BACKGROUNDS = {
		active: "#EA6D0C20",
		completed: "#FFB84C20",
		upcoming: "#F5E6D020",
	};

	return (
		<div
			className='px-2 py-0.5 rounded-full text-xs font-medium'
			style={{
				backgroundColor: BACKGROUNDS[status],
				color: COLORS[status],
			}}
		>
			{status.charAt(0).toUpperCase() + status.slice(1)}
		</div>
	);
}
