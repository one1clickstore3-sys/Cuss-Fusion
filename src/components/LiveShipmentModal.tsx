import React, { useState } from 'react';
import { Language, DeliveryShipment } from '../types';
import { INITIAL_SHIPMENT } from '../data';
import { 
  X, 
  Truck, 
  CheckCircle, 
  Clock, 
  MapPin, 
  Phone, 
  ShieldCheck, 
  RotateCw, 
  AlertCircle,
  BellRing,
  CheckCircle2
} from 'lucide-react';

interface LiveShipmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const LiveShipmentModal: React.FC<LiveShipmentModalProps> = ({
  isOpen,
  onClose,
  language,
}) => {
  if (!isOpen) return null;
  const isUrdu = language === 'ur';

  const [shipment, setShipment] = useState<DeliveryShipment>(INITIAL_SHIPMENT);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(3); // 3 = Out for Delivery
  const [notificationSent, setNotificationSent] = useState(false);

  const handleSimulateNextStep = () => {
    if (activeStepIndex < shipment.milestones.length - 1) {
      const nextIndex = activeStepIndex + 1;
      setActiveStepIndex(nextIndex);
      setNotificationSent(true);
      setTimeout(() => setNotificationSent(false), 4000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-150">
      <div className="bg-slate-950 rounded-[2.5rem] w-full max-w-2xl border border-slate-800 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col text-slate-200">
        {/* Modal Header */}
        <div className="p-6 bg-slate-900/60 border-b border-slate-800 flex items-center justify-between backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold font-display text-white">
                  {isUrdu ? 'لائیو ڈلیوری ٹریکر' : 'Live Delivery Tracker'}
                </h3>
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full animate-pulse">
                  REAL-TIME
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono">
                Order ID: {shipment.orderNumber} • Batch: ZEY-88
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 overflow-y-auto flex-1">
          {/* Notification Toast */}
          {notificationSent && (
            <div className="p-3.5 bg-emerald-950/80 border border-emerald-500/40 rounded-2xl flex items-center gap-2.5 text-xs text-emerald-200 animate-in fade-in">
              <BellRing className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                {isUrdu 
                  ? 'ڈلیوری کی صورتحال اپ ڈیٹ ہو گئی ہے اور ایس ایم ایس الرٹ روانہ کر دیا گیا ہے۔'
                  : 'Shipment milestone updated! Push Notification & WhatsApp alert dispatched.'}
              </span>
            </div>
          )}

          {/* Current Status Highlight Card */}
          <div className="bg-slate-900/40 rounded-2xl p-5 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-sky-400 uppercase tracking-wider">
                Current Shipment Package
              </span>
              <h4 className="text-sm font-bold text-white">
                {shipment.productName}
              </h4>
              <p className="text-xs text-slate-400 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-yellow-500" />
                Destination: {shipment.deliveryArea}
              </p>
            </div>

            <div className="text-left sm:text-right bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase">Estimated Drop-off</span>
              <p className="text-sm font-bold text-emerald-400">
                {shipment.estimatedArrival}
              </p>
            </div>
          </div>

          {/* Milestone Stepper */}
          <div className="space-y-4">
            <h5 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              {isUrdu ? 'ڈلیوری مراحل کی صورتحال:' : 'Live Factory-to-Doorstep Milestones:'}
            </h5>

            <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
              {shipment.milestones.map((milestone, idx) => {
                const isPassed = idx <= activeStepIndex;
                const isCurrent = idx === activeStepIndex;

                return (
                  <div key={milestone.title} className="relative group">
                    {/* Stepper Dot */}
                    <div className={`absolute -left-6 top-1 w-5 h-5 rounded-full flex items-center justify-center border-2 transition-colors ${
                      isPassed
                        ? 'bg-sky-600 border-sky-400 text-white'
                        : 'bg-slate-950 border-slate-800 text-transparent'
                    }`}>
                      {isPassed && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                    </div>

                    <div className="space-y-0.5">
                      <div className="flex items-center justify-between">
                        <p className={`text-xs font-bold ${
                          isCurrent ? 'text-sky-400' : isPassed ? 'text-white' : 'text-slate-500'
                        }`}>
                          {isUrdu ? milestone.urduTitle : milestone.title}
                        </p>
                        <span className="text-[10px] font-mono text-slate-500">{milestone.time}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-snug">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Driver & Van Info */}
          <div className="bg-slate-900/40 rounded-2xl p-4 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 font-bold flex items-center justify-center text-xs">
                TK
              </div>
              <div>
                <p className="text-xs font-bold text-white">{shipment.driverName}</p>
                <p className="text-[11px] text-slate-400">{shipment.vanNumber}</p>
              </div>
            </div>

            <a
              href={`tel:${shipment.driverPhone}`}
              className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Van</span>
            </a>
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="p-4 bg-slate-900/60 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            onClick={handleSimulateNextStep}
            disabled={activeStepIndex >= shipment.milestones.length - 1}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 disabled:opacity-40 transition-colors flex items-center gap-1.5 cursor-pointer border border-slate-700"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>Simulate Step Progress</span>
          </button>

          <button
            onClick={onClose}
            className="px-6 py-2 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
