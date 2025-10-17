
import React, { useState } from 'react';
import Header from './components/Header';
import Map from './components/Map';
import LocationForm from './components/LocationForm';
import BiddingPanel from './components/BiddingPanel';
import DriverInfoPanel from './components/DriverInfoPanel';
import TripProgressPanel from './components/TripProgressPanel';
import TripCompletionPanel from './components/TripCompletionPanel';
import Toast from './components/Toast';
import AuthScreen from './components/AuthScreen';
import DriverSignupScreen from './components/DriverSignupScreen';

import { useRideContext } from './contexts/RideContext';
import { useLanguage } from './contexts/LanguageContext';

type AppScreen = 'AUTH' | 'DRIVER_SIGNUP' | 'MAIN';

function App() {
    const { state } = useRideContext();
    const { status, driver, selectedRide, locations } = state;
    const { toasts } = useLanguage();

    const [screen, setScreen] = useState<AppScreen>('AUTH');
    
    const handleLogin = () => {
        setScreen('MAIN');
    };

    const renderPanel = () => {
        switch (status) {
            case 'IDLE':
                return <LocationForm />;
            case 'AWAITING_BIDS':
            case 'BIDS_RECEIVED':
                return <BiddingPanel />;
            case 'DRIVER_ASSIGNED':
                return driver && <DriverInfoPanel driver={driver} />;
            case 'IN_PROGRESS':
                 return driver && selectedRide && <TripProgressPanel driver={driver} ride={selectedRide} destination={locations.destination} />;
            case 'COMPLETED':
                return driver && selectedRide && <TripCompletionPanel driver={driver} ride={selectedRide} locations={locations} />;
            default:
                return <LocationForm />;
        }
    };
    
    if (screen === 'AUTH') {
        return <AuthScreen onLogin={handleLogin} onNavigateToDriverSignup={() => setScreen('DRIVER_SIGNUP')} />;
    }

    if (screen === 'DRIVER_SIGNUP') {
        return <DriverSignupScreen onBack={() => setScreen('AUTH')} onSignupComplete={() => { setScreen('AUTH'); }} />;
    }

    return (
        <div className="h-screen w-screen flex flex-col font-sans bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
            <Header />
            <main className="flex-grow flex flex-col relative overflow-hidden">
                <Map />

                <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
                    {renderPanel()}
                </div>
                
                {/* Toasts Container */}
                <div aria-live="assertive" className="fixed inset-0 flex flex-col items-end px-4 py-6 pointer-events-none sm:p-6 sm:items-end z-50 space-y-4">
                    {toasts.map(toast => (
                        <Toast key={toast.id} toast={toast} />
                    ))}
                </div>
            </main>
        </div>
    );
}

export default App;
