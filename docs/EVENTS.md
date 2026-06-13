# Event Catalog

Core domain events (see libs/shared/src/domain-events):

- AgentStatusChanged
- InteractionCreated / Routed / Answered / Ended / Transferred
- MessageReceived / Sent
- SummaryGenerated
- SuggestedReplyGenerated
- TranscriptionCompleted
- ... (full list in plan)

All events are persisted via transactional Outbox pattern before being published to RabbitMQ (topic exchange `mpower.events`).

Consumers are idempotent using eventId.
