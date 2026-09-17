package com.example.demo.service;

import com.example.demo.entity.Account;
import com.example.demo.entity.Appointment;
import com.example.demo.entity.PatientProfile;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.AccountRepository;
import com.example.demo.repository.AppointmentRepository;
import com.example.demo.repository.AvailabilitySlotRepository;
import com.example.demo.repository.PatientProfileRepository;
import com.example.demo.repository.PrescriptionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PatientService {

    private final PatientProfileRepository patientProfileRepository;
    private final AppointmentRepository appointmentRepository;
    private final AvailabilitySlotRepository availabilitySlotRepository;
    private final PrescriptionRepository prescriptionRepository;
    private final AccountRepository accountRepository;

    public List<PatientProfile> getAllPatients() {
        return patientProfileRepository.findAll();
    }

    @Transactional
    public void deletePatient(Long id) {
        PatientProfile patient = patientProfileRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found"));

        List<Appointment> appointments = appointmentRepository.findByPatientId(id);
        for (Appointment appt : appointments) {
            prescriptionRepository.findByAppointmentId(appt.getId())
                    .ifPresent(prescriptionRepository::delete);

            if (appt.getSlot() != null) {
                appt.getSlot().setBooked(false);
                availabilitySlotRepository.save(appt.getSlot());
            }
            appointmentRepository.delete(appt);
        }

        Account account = patient.getAccount();
        patientProfileRepository.delete(patient);
        if (account != null) {
            accountRepository.delete(account);
        }
    }
}