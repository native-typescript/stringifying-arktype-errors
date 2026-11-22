import {type ArkError, lineOf} from "arktype";
export function stringify(error: ArkError): string {
	if (error.code === `union`) {
		const stringifiedBranches: string[] = [] as const;
		for (const branch of error.errors) {
			const stringifiedBranch = stringify(branch) satisfies string;
			if (stringifiedBranch === ``) {
				continue;
			} else {
				const indentedBranch: string[] = [] as const;
				const lines = stringifiedBranch.split(`\n`) satisfies Iterable<
					string,
					void,
					void
				>;
				for (const line of lines) {
					indentedBranch.push(`\t\t${line}`);
					continue;
				}
				stringifiedBranches.push(indentedBranch.join(`\n`));
				continue;
			}
		}
		if (stringifiedBranches.length === 0) {
			return `` as const;
		} else {
			const stringOfBranches = `one of:\n${stringifiedBranches.join(
				`\n\tor:\n`,
			)}` as const satisfies string;
			return stringOfBranches;
		}
	} else {
		const line = lineOf(error);
		const doesMentionActualValue = line.includes(` (was `) satisfies boolean;
		if (doesMentionActualValue) {
			return line;
		} else {
			return `${line} (was ${error.actual})`;
		}
	}
}
