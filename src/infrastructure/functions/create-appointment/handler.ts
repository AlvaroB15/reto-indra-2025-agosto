import {APIGatewayProxyEvent, APIGatewayProxyResult} from 'aws-lambda';
import {CreateAppointmentService} from '../../../application/services/CreateAppointment.service';
import {CreateAppointmentDto} from '../../../application/dtos/CreateAppointment.dto';
import {validate} from 'class-validator';
import {plainToInstance} from 'class-transformer';
import {initializeContainer} from "../../di/initialize";
import {httpResponse} from "../../shared/http";

export const handler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
    try {
        const container = initializeContainer();
        const createAppointmentService = container.get<CreateAppointmentService>('CreateAppointmentService');

        if (!event.body) {
            return httpResponse(400, JSON.stringify({
                message: 'Request body is required'
            }));
        }

        const body = JSON.parse(event.body);

        // Validar DTO
        const createAppointmentDto = plainToInstance(CreateAppointmentDto, body);
        const errors = await validate(createAppointmentDto);

        if (errors.length > 0) {
            return httpResponse(400, JSON.stringify({
                message: 'Validation failed',
                errors: errors.map(err => ({
                    property: err.property,
                    constraints: err.constraints
                }))
            }));
        }

        const result = await createAppointmentService.execute(createAppointmentDto);
        return httpResponse(201, JSON.stringify(result));

    } catch (error) {
        console.error('Error creating appointment:', error);
        return httpResponse(500, JSON.stringify({
            message: 'Internal server error',
            error: error instanceof Error ? error.message : 'Unknown error'
        }));
    }
};
