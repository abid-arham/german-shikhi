export type TSaid = [german: string, bangla: string];
export type TWrongReply = [german: string, why: string];

/** Something Rina says, and three replies to choose from. */
export interface IChatTurn {
	rina: TSaid;
	/** What the learner should do, when it isn't simply to answer. */
	task?: string;
	reply: TSaid;
	wrong: [TWrongReply, TWrongReply];
}

/** A talk with Rina in one town. */
export interface IChat {
	title: string;
	pic: string;
	intro: string;
	turns: IChatTurn[];
	/** How it ends, shown with the result. */
	end: string;
}
