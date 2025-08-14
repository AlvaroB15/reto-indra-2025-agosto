import { AppointmentDynamoDBRepository } from '../../domain/repositories/AppointmentDynamoDB.repository';
import { CreateAppointmentDto } from '../dtos/CreateAppointment.dto';
import { AppointmentMapper } from '../mappers/Appointment.mapper';
import { AppointmentResponseDto } from '../dtos/AppointmentResponse.dto';
import { AppointmentPublisherService } from '../../domain/services/AppointmentPublisher.service';

export class CreateAppointmentService {
    constructor(
        private readonly appointmentDynamoRepository: AppointmentDynamoDBRepository,
        private readonly appointmentPublisherSnsService: AppointmentPublisherService
    ) {}

    async execute(dto: CreateAppointmentDto): Promise<AppointmentResponseDto> {
        const appointment = AppointmentMapper.toDomain(dto);
        const savedAppointment = await this.appointmentDynamoRepository.save(appointment);

        // Publicar evento al SNS
        await this.appointmentPublisherSnsService.publishAppointmentCreated(savedAppointment);

        return AppointmentMapper.toResponseDto(savedAppointment);
    }
}
