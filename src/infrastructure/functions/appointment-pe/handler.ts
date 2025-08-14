import {SQSEvent, SQSHandler} from 'aws-lambda';
import {MySQLAppointmentPeruRepository} from '../../mysql/AppointmentPeru.repository';
import {EventBridgeService} from '../../aws/eventbridge/Eventbridge.service';
import {Appointment, CountryISO, AppointmentStatus} from '../../../domain/entities/Appointment.entity';
import {initializeContainer} from "../../di/initialize";

export const handler: SQSHandler = async (event: SQSEvent) => {
    const container = initializeContainer();
    const peruRepository = container.get<MySQLAppointmentPeruRepository>('MySQLAppointmentPeruRepository');
    const eventBridgeService = container.get<EventBridgeService>('EventBridgeService');

    try {
        for (const record of event.Records) {
            const message = JSON.parse(record.body);
            const appointmentData = JSON.parse(message.Message);
            const appointment = new Appointment({
                id: appointmentData.id,
                insuredId: appointmentData.insuredId,
                scheduleId: appointmentData.scheduleId,
                countryISO: appointmentData.countryISO,
                status: AppointmentStatus.COMPLETED,
                createdAt: new Date(appointmentData.createdAt),
                updatedAt: new Date(),
                scheduleDetails: appointmentData.scheduleDetails || {}
            });

            await peruRepository.saveAppointment(appointment);
            // Publicar evento de confirmación a EventBridge
            await eventBridgeService.publishAppointmentConfirmed(
                appointment.id,
                CountryISO.PERU
            );
        }
    } catch (error) {
        console.error('Error processing messages:', error);
        throw error;
    }
};
