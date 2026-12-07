
import { Injectable, NotFoundException } from '@nestjs/common';

export interface Event {
  id: number;
  name: string;
  description: string;
  sellingDate: string;
  startHour: string;
  place: string;
  maximumPersonCapacity: number;
  category: string;
  author: string;
  imageUrl: string;
}

@Injectable()
export class EventsService {
  private events: Event[] = [
    {
      id: 1,
      name: 'Rollyin bells',
      description: 'The Rollyin bells is a musical event for people to make felling of music, and different in all flavors',
      sellingDate: '2026-09-20',
      startHour: '2026-10-20T08:00:00Z',
      place: 'Sao Paulo',
      maximumPersonCapacity: 20000,
      category: 'Musical',
      author: 'Jeysson Mell',
      imageUrl: 'rollyin_bells.jpg',
    },
    {
      id: 2,
      name: 'Meryin East',
      description: 'The Meryin East is a teather event for people to make felling of music, and different in all flavors',
      sellingDate: '2026-10-20',
      startHour: '2026-11-20T12:45:00Z',
      place: 'Rio de Janeiro',
      maximumPersonCapacity: 2000,
      category: 'Teather',
      author: 'Merlen Katie',
      imageUrl: 'meryin_east.jpg',
    },
    {
      id: 3,
      name: 'Larry Sethel',
      description: 'The Larry Sethel is a Debate event for people to make felling of music, and different in all flavors',
      sellingDate: '2026-02-11',
      startHour: '2026-12-22T05:00:00Z',
      place: 'New Jersey',
      maximumPersonCapacity: 52000,
      category: 'Debate',
      author: 'Eiky Dinchkov',
      imageUrl: 'larry_sethel.jpg',
    },
    {
      id: 4,
      name: 'Hurron Mashion',
      description: 'The Hurron Mashion is a movie event for people to make felling of music, and different in all flavors',
      sellingDate: '2026-12-12',
      startHour: '2027-12-22T02:30:00Z',
      place: 'Bogota',
      maximumPersonCapacity: 2050,
      category: 'Movie',
      author: 'Fench Tork',
      imageUrl: 'hurron_mashion.jpg',
    },
    {
      id: 5,
      name: 'Golf enticipity',
      description: 'The Golf enticipity is a conference event for people earest to get a better idea of the machine learning alghoritm and its unique development in real situations',
      sellingDate: '2026-11-12',
      startHour: '2027-11-12T22:00:00Z',
      place: 'Lima',
      maximumPersonCapacity: 2050,
      category: 'Movie',
      author: 'Fench Tork',
      imageUrl: 'golf_anticipity.jpg',
    },
  ];

  findAll(): Event[] {
    return this.events;
  }

  findOne(id: string): Event {
    const event = this.events.find(
      (event) => event.id === Number(id),
    );

    if (!event) {
      throw new NotFoundException(
        `No se encontró el evento con ID ${id}`,
      );
    }

    return event;
  }
}
