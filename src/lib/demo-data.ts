export type PortalBooking = {
  id: string;
  booking_code: string;
  student_name: string;
  tutor_name: string;
  subject: string;
  session_date: string;
  session_time: string;
  amount: string;
  receipt_name: string;
  status: string;
  isDemo: boolean;
};

export const DEMO_BOOKINGS: PortalBooking[] = [
  {
    id: "demo-1042",
    booking_code: "BK-1042",
    student_name: "Hamza Ali",
    tutor_name: "Dr. Ayesha Khan",
    subject: "IB Math HL",
    session_date: "2027-01-02",
    session_time: "5:00 PM",
    amount: "$35.00",
    receipt_name: "receipt_1042.png",
    status: "Confirmed",
    isDemo: true,
  },
  {
    id: "demo-1045",
    booking_code: "BK-1045",
    student_name: "Hamza Ali",
    tutor_name: "Tariq Mahmood",
    subject: "Mechanics",
    session_date: "2027-01-04",
    session_time: "4:00 PM",
    amount: "$30.00",
    receipt_name: "receipt_1045.png",
    status: "Pending Verification",
    isDemo: true,
  },
];
