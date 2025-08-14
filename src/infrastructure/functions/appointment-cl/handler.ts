import {SQSEvent, SQSHandler} from 'aws-lambda';
import {MySQLAppointmentChileRepository} from '../../mysql/AppointmentChile.repository';
import {EventBridgeService} from '../../aws/eventbridge/Eventbridge.service';
import {Appointment, CountryISO, AppointmentStatus} from '../../../domain/entities/Appointment.entity';
import {initializeContainer} from "../../di/initialize";

export const handler: SQSHandler = async (event: SQSEvent) => {
    const container = initializeContainer();
    const chileRepository = container.get<MySQLAppointmentChileRepository>('MySQLAppointmentChileRepository');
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
                updatedAt: new Date()
            });

            await chileRepository.saveAppointment(appointment);
            // Publicar evento de confirmación a EventBridge
            await eventBridgeService.publishAppointmentConfirmed(
                appointment.id,
                CountryISO.CHILE
            );
        }
    } catch (error) {
        console.error('Error processing messages:', error);
        throw error;
    }
};
