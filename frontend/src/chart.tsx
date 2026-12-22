import {
	AreaChart,
	Area,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	ResponsiveContainer,
} from "recharts";
import type { Run } from "./utils";
export default function Chart({
	groups,
	versions,
}: {
	groups: Run[][];
	versions: string[];
}) {
	const totals = versions.map(() => 0);
	const points = Array.from({ length: groups[0].length + 1 }, (_, index) => {
		const point: Record<string, number> = { index };
		versions.forEach((v, i) => {
			if (index && !groups[i][index - 1].issues.length) totals[i]++;
			point[v] = totals[i];
		});
		return point;
	});
	return (
		<ResponsiveContainer width="100%" height="100%">
			<AreaChart data={points} margin={{ left: -26, right: 12, top: 8 }}>
				<defs>
					{versions.map((v) => (
						<linearGradient key={v} id={v} x1="0" y1="0" x2="0" y2="1">
							<stop
								offset="0%"
								stopColor={v === "V1" ? "#9a99a4" : "#fa5a24"}
								stopOpacity={0.19}
							/>
							<stop
								offset="100%"
								stopColor={v === "V1" ? "#9a99a4" : "#fa5a24"}
								stopOpacity={0}
							/>
						</linearGradient>
					))}
				</defs>
				<CartesianGrid vertical={false} strokeDasharray="4 4" />
				<XAxis
					dataKey="index"
					axisLine={false}
					tickLine={false}
					tickMargin={9}
					minTickGap={20}
				/>
				<YAxis axisLine={false} tickLine={false} allowDecimals={false} />
				<Tooltip
					contentStyle={{
						background: "var(--panel)",
						borderColor: "var(--border)",
						borderRadius: 10,
					}}
					labelFormatter={(x) => `Scenarios tested: ${x}`}
				/>
				{[...versions].reverse().map((v) => (
					<Area
						key={v}
						name={`Agent ${v}`}
						dataKey={v}
						stroke={v === "V1" ? "#9a99a4" : "#fa5a24"}
						isAnimationActive={false}
						strokeWidth={2.5}
						fill={`url(#${v})`}
					/>
				))}
			</AreaChart>
		</ResponsiveContainer>
	);
}
