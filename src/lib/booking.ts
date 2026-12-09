export interface BookingRequest {
  name: string;
  phone: string;
  car_model: string;
  car_class?: string;
  services?: string[];
  total_price?: number;
  work_days?: string;
}

const STORAGE_KEY = 'apex_booking_requests';

function saveLocal(request: BookingRequest) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const list: BookingRequest[] = raw ? JSON.parse(raw) : [];
    list.push({ ...request, created_at: new Date().toISOString() } as BookingRequest);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // localStorage unavailable — the request is still accepted in memory
  }
}

export async function submitBookingRequest(request: BookingRequest): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 700));
  saveLocal(request);
}
