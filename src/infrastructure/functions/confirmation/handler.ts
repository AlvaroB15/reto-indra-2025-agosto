import { SQSEvent, SQSHandler } from 'aws-lambda';
import { CompleteAppointmentService } from '../../../application/services/CompleteAppointment.service';
import {initializeContainer} from "../../di/initialize";

export const handler: SQSHandler = async (event: SQSEvent) => {

    const container = initializeContainer();
    const completeAppointmentService = container.get<CompleteAppointmentService>('CompleteAppointmentService');

    try {
        for (const record of event.Records) {
            const body = JSON.parse(record.body);
            const appointmentId = body.detail.appointmentId;

            if (!appointmentId) {
                console.error('No appointmentId found in message:', body);
                throw new Error('Formato de mensaje no válido - falta appointmentId');
            }

            // Actualizar estado de la cita a 'completed' en DynamoDB
            await completeAppointmentService.execute(appointmentId);
        }
    } catch (error) {
        console.error('Error completing appointments:', error);
        throw error;
    }
};
