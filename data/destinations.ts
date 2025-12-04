import { Destination } from '@/types/destination';

export const destinations: Destination[] = [
  {
    id: 'paris',
    name: 'Paris',
    country: 'França',
    description: 'A cidade luz, famosa pela Torre Eiffel, museus icônicos e gastronomia excepcional.',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
    price: 5500,
    rating: 4.8,
    duration: '7 dias',
    highlights: ['Torre Eiffel', 'Museu do Louvre', 'Arco do Triunfo', 'Catedral de Notre-Dame'],
    bestTimeToVisit: 'Abril a Junho',
    activities: ['City tours', 'Degustação de vinhos', 'Passeio de barco no Sena', 'Visita a museus']
  },
  {
    id: 'tokyo',
    name: 'Tóquio',
    country: 'Japão',
    description: 'Metrópole vibrante que combina tradição milenar com tecnologia de ponta.',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
    price: 8200,
    rating: 4.9,
    duration: '10 dias',
    highlights: ['Monte Fuji', 'Templo Senso-ji', 'Shibuya Crossing', 'Palácio Imperial'],
    bestTimeToVisit: 'Março a Maio',
    activities: ['Cerimônia do chá', 'Karaokê', 'Degustação de sushi', 'Visita a templos']
  },
  {
    id: 'nova-york',
    name: 'Nova York',
    country: 'Estados Unidos',
    description: 'A cidade que nunca dorme, centro cultural e financeiro do mundo.',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80',
    price: 7000,
    rating: 4.7,
    duration: '8 dias',
    highlights: ['Estátua da Liberdade', 'Central Park', 'Times Square', 'Empire State Building'],
    bestTimeToVisit: 'Setembro a Novembro',
    activities: ['Broadway shows', 'Compras na 5ª Avenida', 'Museus', 'Food tours']
  },
  {
    id: 'roma',
    name: 'Roma',
    country: 'Itália',
    description: 'A cidade eterna, repleta de história, arte e culinária italiana autêntica.',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80',
    price: 4800,
    rating: 4.6,
    duration: '6 dias',
    highlights: ['Coliseu', 'Vaticano', 'Fontana di Trevi', 'Fórum Romano'],
    bestTimeToVisit: 'Abril a Junho',
    activities: ['Visita a ruínas antigas', 'Degustação de massas', 'Tour pelo Vaticano', 'Gelaterias']
  },
  {
    id: 'maldivas',
    name: 'Maldivas',
    country: 'Maldivas',
    description: 'Paraíso tropical com praias de areia branca e águas cristalinas.',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80',
    price: 12000,
    rating: 4.9,
    duration: '7 dias',
    highlights: ['Bangalôs sobre a água', 'Recifes de coral', 'Praias paradisíacas', 'Pôr do sol espetacular'],
    bestTimeToVisit: 'Novembro a Abril',
    activities: ['Mergulho', 'Snorkeling', 'Spa', 'Passeios de barco']
  },
  {
    id: 'barcelona',
    name: 'Barcelona',
    country: 'Espanha',
    description: 'Cidade vibrante com arquitetura única de Gaudí e cultura catalã rica.',
    image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&q=80',
    price: 5200,
    rating: 4.7,
    duration: '6 dias',
    highlights: ['Sagrada Família', 'Park Güell', 'La Rambla', 'Casa Batlló'],
    bestTimeToVisit: 'Maio a Junho',
    activities: ['Tour arquitetônico', 'Tapas tour', 'Praias', 'Vida noturna']
  },
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'Emirados Árabes',
    description: 'Cidade futurista no deserto com arranha-céus icônicos e luxo incomparável.',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
    price: 9500,
    rating: 4.8,
    duration: '5 dias',
    highlights: ['Burj Khalifa', 'Palm Jumeirah', 'Dubai Mall', 'Deserto'],
    bestTimeToVisit: 'Novembro a Março',
    activities: ['Safari no deserto', 'Compras', 'Esqui indoor', 'Jantar em arranha-céus']
  },
  {
    id: 'rio-de-janeiro',
    name: 'Rio de Janeiro',
    country: 'Brasil',
    description: 'Cidade maravilhosa com praias icônicas, montanhas e cultura vibrante.',
    image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800&q=80',
    price: 3500,
    rating: 4.6,
    duration: '6 dias',
    highlights: ['Cristo Redentor', 'Pão de Açúcar', 'Copacabana', 'Ipanema'],
    bestTimeToVisit: 'Dezembro a Março',
    activities: ['Praias', 'Trilhas', 'Samba', 'Mirantes']
  }
];

export function getDestinationById(id: string): Destination | undefined {
  return destinations.find(dest => dest.id === id);
}
