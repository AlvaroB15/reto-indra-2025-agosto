import { Appointment, CountryISO, AppointmentStatus } from '../../domain/entities/Appointment.entity';
import { CreateAppointmentDto } from '../dtos/CreateAppointment.dto';
import { AppointmentResponseDto } from '../dtos/AppointmentResponse.dto';
import { v5 as uuidv5 } from 'uuid';

export class AppointmentMapper {
    // Namespace UUID para generar ID determinístico
    private static readonly NAMESPACE = '6ba7b810-9dad-11d1-80b4-00c04fd430c8';

    static toDomain(dto: CreateAppointmentDto): Appointment {
        // Generar ID determinístico basado en los datos de la cita
        const appointmentKey = `${dto.insuredId}-${dto.scheduleId}-${dto.countryISO}`;
        const deterministicId = uuidv5(appointmentKey, this.NAMESPACE);

        return new Appointment({
            id: deterministicId,
            insuredId: dto.insuredId,
            scheduleId: dto.scheduleId,
            countryISO: dto.countryISO as CountryISO,
            status: AppointmentStatus.PENDING,
            createdAt: new Date(),
            updatedAt: new Date()
        });
    }

    static toResponseDto(entity: Appointment): AppointmentResponseDto {
        const dto = new AppointmentResponseDto();
        dto.id = entity.id;
        dto.insuredId = entity.insuredId;
        dto.scheduleId = entity.scheduleId;
        dto.countryISO = entity.countryISO;
        dto.status = entity.status;
        dto.createdAt = entity.createdAt;
        dto.updatedAt = entity.updatedAt;
        return dto;
    }

    static toResponseDtoList(entities: Appointment[]): AppointmentResponseDto[] {
        return entities.map(entity => this.toResponseDto(entity));
    }
}
