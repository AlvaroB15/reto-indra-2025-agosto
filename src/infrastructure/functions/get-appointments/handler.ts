import {APIGatewayProxyEvent, APIGatewayProxyResult} from 'aws-lambda';
import {GetAppointmentsService} from '../../../application/services/GetAppointments.service';
import {initializeContainer} from "../../di/initialize";
import {httpResponse} from "../../shared/http";

export const handler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
    try {
        const container = initializeContainer();
        const getAppointmentsService = container.get<GetAppointmentsService>('GetAppointmentsService');
        const insuredId = event.queryStringParameters?.insuredId;

        if (!insuredId) {
            return httpResponse(400, JSON.stringify({
                message: 'Missing required parameter: insuredId'
            }));
        }

        // Validar formato del insuredId (5 dígitos)
        if (!/^\d{5}$/.test(insuredId)) {
            return httpResponse(400, JSON.stringify({
                message: 'Invalid insuredId format. It must be a 5-digit number.'
            }));
        }

        const appointments = await getAppointmentsService.execute(insuredId);
        if (appointments.length === 0) {
            return httpResponse(404, JSON.stringify({
                message: 'No appointments found for the given insuredId.'
            }));
        }

        return httpResponse(200, JSON.stringify(appointments));
    } catch (error) {
        console.error('Error getting appointments:', error);
        return httpResponse(500, JSON.stringify({
            message: 'Internal server error',
            error: error instanceof Error ? error.message : 'Unknown error'
        }));
    }
};
