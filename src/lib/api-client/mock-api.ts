import type {
  AuthResponse,
  Booking,
  BookingInput,
  BookingUpdate,
  DashboardStats,
  HealthStatus,
  LoginInput,
  Message,
  MessageInput,
  PortfolioItem,
  RegisterInput,
  Service,
  Testimonial,
  User,
} from "./generated/api.schemas";

type LocalApiResult =
  | { handled: true; data: unknown }
  | { handled: false };

type MutableData = {
  users: User[];
  bookings: Booking[];
  messages: Message[];
};

const USERS_KEY = "synceve_demo_users";
const BOOKINGS_KEY = "synceve_demo_bookings";
const MESSAGES_KEY = "synceve_demo_messages";
const TOKEN_KEY = "synceve_token";
const CLIENT_TOKEN_PREFIX = "synceve-demo-user-";
const ADMIN_TOKEN = "synceve-demo-admin";

const nowIso = () => new Date().toISOString();

const demoServices: Service[] = [
  {
    id: 1,
    name: "Corporate Galas",
    description: "Precision-engineered events for elite brands.",
    icon: "Briefcase",
    features: "Logistics, Branding",
  },
  {
    id: 2,
    name: "Luxury Weddings",
    description: "Bespoke celebrations architected with flawless detail.",
    icon: "Heart",
    features: "Design, Catering",
  },
  {
    id: 3,
    name: "Large-Scale Festivals",
    description: "Massive productions managed with surgical precision.",
    icon: "Music",
    features: "Permits, Security",
  },
];

const demoPortfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Coke Studio Bharat",
    category: "Festival",
    imageUrl: "/fit-india-event.jpg",
    description: "Volunteer management and logistics for a high-energy cultural production.",
    tags: "Festival,Production,Logistics",
    createdAt: nowIso(),
  },
  {
    id: 2,
    title: "Executive Brand Gala",
    category: "Gala",
    imageUrl: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900&q=80",
    description: "An intimate premium dinner with layered lighting and hospitality coordination.",
    tags: "Gala,Dining,Luxury",
    createdAt: nowIso(),
  },
  {
    id: 3,
    title: "Modern Product Launch",
    category: "Corporate",
    imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=80",
    description: "A polished launch environment for keynote sessions and executive networking.",
    tags: "Corporate,Stage,Branding",
    createdAt: nowIso(),
  },
];

const demoTestimonials: Testimonial[] = [
  {
    id: 1,
    clientName: "Aarav Mehta",
    role: "Founder, Luxury Retail Brand",
    content: "The execution felt effortless from the guest side, but every detail was clearly planned with precision.",
    rating: 5,
    avatarUrl: null,
    createdAt: nowIso(),
  },
  {
    id: 2,
    clientName: "Priya Sharma",
    role: "Wedding Client",
    content: "They translated our vision into an elegant celebration without losing the personal touch.",
    rating: 5,
    avatarUrl: null,
    createdAt: nowIso(),
  },
];

const defaultUsers: User[] = [
  {
    id: 1,
    name: "SyncEve Admin",
    email: "admin@synceve.demo",
    role: "ADMIN",
    createdAt: nowIso(),
  },
  {
    id: 2,
    name: "Demo Client",
    email: "client@synceve.demo",
    role: "CLIENT",
    createdAt: nowIso(),
  },
];

const defaultBookings: Booking[] = [
  {
    id: 1,
    clientName: "Demo Client",
    clientEmail: "client@synceve.demo",
    clientPhone: "+91 98765 43210",
    eventType: "Corporate",
    eventDate: "2026-08-20",
    guestCount: 250,
    budget: "$100k - $500k",
    status: "PENDING",
    message: "We are planning a premium product launch with stage production, guest hospitality, and brand installations.",
    userId: 2,
    createdAt: nowIso(),
  },
];

const defaultMessages: Message[] = [
  {
    id: 1,
    bookingId: 1,
    senderName: "SyncEve Concierge",
    senderRole: "ADMIN",
    content: "Thank you for sharing the brief. We will prepare a high-level event plan and timeline for your review.",
    createdAt: nowIso(),
  },
];

function getStorage(): Storage | null {
  if (typeof window === "undefined") return null;

  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function readStoredArray<T>(key: string, fallback: T[]): T[] {
  const storage = getStorage();
  if (!storage) return [...fallback];

  const raw = storage.getItem(key);
  if (!raw) {
    storage.setItem(key, JSON.stringify(fallback));
    return [...fallback];
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [...fallback];
  } catch {
    storage.setItem(key, JSON.stringify(fallback));
    return [...fallback];
  }
}

function writeStoredArray<T>(key: string, value: T[]): void {
  const storage = getStorage();
  if (storage) storage.setItem(key, JSON.stringify(value));
}

function loadData(): MutableData {
  return {
    users: readStoredArray<User>(USERS_KEY, defaultUsers),
    bookings: readStoredArray<Booking>(BOOKINGS_KEY, defaultBookings),
    messages: readStoredArray<Message>(MESSAGES_KEY, defaultMessages),
  };
}

function saveData(data: MutableData): void {
  writeStoredArray(USERS_KEY, data.users);
  writeStoredArray(BOOKINGS_KEY, data.bookings);
  writeStoredArray(MESSAGES_KEY, data.messages);
}

function parseBody<T>(body: BodyInit | null | undefined): T {
  if (typeof body === "string" && body.trim()) {
    return JSON.parse(body) as T;
  }

  return {} as T;
}

function getCurrentUser(data: MutableData): User | null {
  const storage = getStorage();
  const token = storage?.getItem(TOKEN_KEY);

  if (token === ADMIN_TOKEN) return data.users.find((user) => user.role === "ADMIN") ?? null;

  if (token?.startsWith(CLIENT_TOKEN_PREFIX)) {
    const id = Number(token.replace(CLIENT_TOKEN_PREFIX, ""));
    return data.users.find((user) => user.id === id) ?? null;
  }

  return null;
}

function createToken(user: User): string {
  return user.role === "ADMIN" ? ADMIN_TOKEN : `${CLIENT_TOKEN_PREFIX}${user.id}`;
}

function nextId<T extends { id: number }>(items: T[]): number {
  return items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}

function dashboardStats(bookings: Booking[]): DashboardStats {
  return {
    totalBookings: bookings.length,
    pendingBookings: bookings.filter((booking) => booking.status === "PENDING").length,
    confirmedBookings: bookings.filter((booking) => booking.status === "CONFIRMED").length,
    completedBookings: bookings.filter((booking) => booking.status === "COMPLETED").length,
    totalPortfolioItems: demoPortfolioItems.length,
    totalTestimonials: demoTestimonials.length,
    recentBookings: bookings.slice(0, 5),
  };
}

function getPath(url: string): string | null {
  try {
    const parsed = new URL(url, typeof window !== "undefined" ? window.location.origin : "http://localhost");
    return parsed.pathname;
  } catch {
    return url.startsWith("/api/") ? url.split("?", 1)[0] : null;
  }
}

function getSearchParams(url: string): URLSearchParams {
  try {
    return new URL(url, typeof window !== "undefined" ? window.location.origin : "http://localhost").searchParams;
  } catch {
    return new URLSearchParams();
  }
}

export async function handleLocalApiRequest(
  url: string,
  method: string,
  body: BodyInit | null | undefined,
): Promise<LocalApiResult> {
  const path = getPath(url);

  if (!path?.startsWith("/api/")) {
    return { handled: false };
  }

  const data = loadData();

  if (method === "GET" && path === "/api/healthz") {
    return { handled: true, data: { status: "ok" } satisfies HealthStatus };
  }

  if (method === "GET" && path === "/api/services") {
    return { handled: true, data: demoServices };
  }

  if (method === "GET" && path === "/api/portfolio") {
    const category = getSearchParams(url).get("category");
    const items = category
      ? demoPortfolioItems.filter((item) => item.category === category)
      : demoPortfolioItems;
    return { handled: true, data: items };
  }

  if (method === "GET" && path.startsWith("/api/portfolio/")) {
    const id = Number(path.replace("/api/portfolio/", ""));
    const item = demoPortfolioItems.find((portfolioItem) => portfolioItem.id === id);
    return { handled: true, data: item ?? demoPortfolioItems[0] };
  }

  if (method === "GET" && path === "/api/testimonials") {
    return { handled: true, data: demoTestimonials };
  }

  if (method === "POST" && path === "/api/testimonials") {
    const input = parseBody<Partial<Testimonial>>(body);
    const testimonial: Testimonial = {
      id: demoTestimonials.length + 1,
      clientName: input.clientName ?? "Demo Client",
      role: input.role ?? "Client",
      content: input.content ?? "Wonderful event execution.",
      rating: input.rating ?? 5,
      avatarUrl: input.avatarUrl ?? null,
      createdAt: nowIso(),
    };
    demoTestimonials.push(testimonial);
    return { handled: true, data: testimonial };
  }

  if (method === "POST" && path === "/api/auth/login") {
    const input = parseBody<LoginInput>(body);
    const email = input.email.toLowerCase();
    let user = data.users.find((storedUser) => storedUser.email.toLowerCase() === email);

    if (!user) {
      user = email.includes("admin")
        ? data.users.find((storedUser) => storedUser.role === "ADMIN") ?? defaultUsers[0]
        : data.users.find((storedUser) => storedUser.role !== "ADMIN") ?? defaultUsers[1];
    }

    return {
      handled: true,
      data: {
        token: createToken(user),
        user,
      } satisfies AuthResponse,
    };
  }

  if (method === "POST" && path === "/api/auth/register") {
    const input = parseBody<RegisterInput>(body);
    const user: User = {
      id: nextId(data.users),
      name: input.name,
      email: input.email,
      role: "CLIENT",
      createdAt: nowIso(),
    };

    data.users.push(user);
    saveData(data);

    return {
      handled: true,
      data: {
        token: createToken(user),
        user,
      } satisfies AuthResponse,
    };
  }

  if (method === "GET" && path === "/api/auth/me") {
    const user = getCurrentUser(data) ?? data.users.find((storedUser) => storedUser.role !== "ADMIN") ?? defaultUsers[1];
    return { handled: true, data: user };
  }

  if (method === "GET" && path === "/api/bookings") {
    const user = getCurrentUser(data);
    const bookings = user?.role === "ADMIN"
      ? data.bookings
      : data.bookings.filter((booking) => !user || booking.userId === user.id || booking.userId === null);
    return { handled: true, data: bookings };
  }

  if (method === "POST" && path === "/api/bookings") {
    const input = parseBody<BookingInput>(body);
    const user = getCurrentUser(data);
    const booking: Booking = {
      id: nextId(data.bookings),
      clientName: input.clientName,
      clientEmail: input.clientEmail,
      clientPhone: input.clientPhone ?? null,
      eventType: input.eventType,
      eventDate: input.eventDate,
      guestCount: Number(input.guestCount),
      budget: input.budget,
      status: "PENDING",
      message: input.message,
      userId: user?.id ?? null,
      createdAt: nowIso(),
    };

    data.bookings.unshift(booking);
    saveData(data);
    return { handled: true, data: booking };
  }

  if (path.startsWith("/api/bookings/")) {
    const id = Number(path.replace("/api/bookings/", ""));
    const bookingIndex = data.bookings.findIndex((booking) => booking.id === id);

    if (bookingIndex === -1) {
      return { handled: true, data: data.bookings[0] ?? defaultBookings[0] };
    }

    if (method === "GET") {
      return { handled: true, data: data.bookings[bookingIndex] };
    }

    if (method === "PATCH") {
      const update = parseBody<BookingUpdate>(body);
      data.bookings[bookingIndex] = {
        ...data.bookings[bookingIndex],
        status: update.status ?? data.bookings[bookingIndex].status,
      };
      saveData(data);
      return { handled: true, data: data.bookings[bookingIndex] };
    }
  }

  if (path.startsWith("/api/messages/")) {
    const bookingId = Number(path.replace("/api/messages/", ""));

    if (method === "GET") {
      return {
        handled: true,
        data: data.messages.filter((message) => message.bookingId === bookingId),
      };
    }

    if (method === "POST") {
      const input = parseBody<MessageInput>(body);
      const message: Message = {
        id: nextId(data.messages),
        bookingId,
        senderName: input.senderName,
        senderRole: input.senderRole,
        content: input.content,
        createdAt: nowIso(),
      };

      data.messages.push(message);
      saveData(data);
      return { handled: true, data: message };
    }
  }

  if (method === "GET" && path === "/api/stats/dashboard") {
    return { handled: true, data: dashboardStats(data.bookings) };
  }

  return { handled: false };
}
