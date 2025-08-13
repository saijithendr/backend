import { IEvent, Event } from '@MongooseModels/event';
import { MongooseBaseRepository } from '@MongooseRepository/base.repository';

/**
 * Future Plan:
 * should move this events into Kafka or RabbitMQ
 */

export default class EventController {
	public static async getEvents(): Promise<IEvent[]> {
		return await MongooseBaseRepository.getResources(Event, { eventType: 'tenant_creation' }, { skip: 0, limit: 5 });
	}

	public static async getEventById(id: string): Promise<IEvent | null> {
		return await MongooseBaseRepository.getResourceById(Event, id);
	}

	public static async createEvent(data: Partial<IEvent>): Promise<IEvent> {
		return await MongooseBaseRepository.createResource(Event, data);
	}
}
