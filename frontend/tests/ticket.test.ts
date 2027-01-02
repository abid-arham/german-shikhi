import "./setup";
import assert from "node:assert/strict";
import test from "node:test";
import { TicketService } from "../src/app/module/ticket/ticket.service";

test("without a ticket nothing is open, also before sign-up opens", async () => {
	await TicketService.loadTicket();
	assert.equal(TicketService.isSignUpOpen(), false);
	assert.equal(TicketService.isPaid(), false);
	assert.equal(TicketService.isMember(), false);
});
