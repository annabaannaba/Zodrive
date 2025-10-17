import { translations } from './translations';

export type Theme = 'light' | 'dark';

export type Language = 'en' | 'ar';

export type TranslationKey = keyof typeof translations.en;

export interface Toast {
    id: number;
    messageKey: TranslationKey;
    type: 'success' | 'error';
}

export interface Location {
    pickup: string;
    destination: string;
}

export interface RideOption {
    id: string;
    name: string;
    description: string;
    fare: number;
    eta: {
        min: number;
        max: number;
    };
    icon: string;
}

export interface Driver {
    name: string;
    rating: number;
    avatarUrl: string;
    vehicle: string;
    licensePlate: string;
    eta: number; // in minutes
}

export interface DriverBid {
    driver: Driver;
    fare: number;
}

export type RideStatus =
    | 'IDLE' 
    | 'AWAITING_BIDS'
    | 'BIDS_RECEIVED'
    | 'DRIVER_ASSIGNED'
    | 'IN_PROGRESS'
    | 'COMPLETED';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

// New types for professional driver registration
export type VerificationStatus = 'pending' | 'approved' | 'rejected';

export interface VerificationDocuments {
    personalPhoto: File | null;
    driversLicense: File | null;
    vehicleRegistration: File | null;
    vehicleFront: File | null;
    vehicleBack: File | null;
}
export interface DriverProfile {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    city: string;
    vehicleType: string;
    vehicleModel: string;
    licensePlate: string;
    vehicleColor: string;
    documents: VerificationDocuments;
    verificationStatus: VerificationStatus;
}