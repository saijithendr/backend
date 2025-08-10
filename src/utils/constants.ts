export class Constants {
	public static Events = {
		USER_TEST: 'user.test',
		LOG_INCOMING_REQUEST: 'log.request',
		LOG_OUTGOING_REQUEST: 'log.response',
	};

	public static ErrorCodes = {
		INTERNAL_SERVER_ERROR: 'INTERNAL_SERVER_ERROR',
		BAD_REQUEST_PARAMS: 'BAD_REQUEST_PARAMS',
		SERVICE_ERROR: 'SERVICE_ERROR',
	};

	public static usageMetrics = [
		{ metricName: 'appointment_bookings', displayName: 'Appointment Bookings', description: 'Number of appointments booked' },
		{ metricName: 'patient_registrations', displayName: 'Patient Registrations', description: 'Number of patients registered' },
		{ metricName: 'medical_record_accesses', displayName: 'Medical Record Accesses', description: 'Number of medical records accessed' },
		{ metricName: 'prescription_issued', displayName: 'Prescriptions Issued', description: 'Number of prescriptions issued' },
		{ metricName: 'diagnosis_entries', displayName: 'Diagnosis Entries', description: 'Number of diagnoses entered' },
		{ metricName: 'lab_tests_ordered', displayName: 'Lab Tests Ordered', description: 'Number of lab tests ordered' },
		{ metricName: 'lab_results_accesses', displayName: 'Lab Results Accesses', description: 'Number of lab results accessed' },
		{ metricName: 'pharmacy_orders', displayName: 'Pharmacy Orders', description: 'Number of pharmacy orders placed' },
		{ metricName: 'billings_generated', displayName: 'Billings Generated', description: 'Number of billing records generated' },
		{ metricName: 'user_accounts_created', displayName: 'User Accounts Created', description: 'Number of user accounts created' },
		{ metricName: 'api_calls', displayName: 'API Calls', description: 'Number of API calls made' },
		{ metricName: 'notifications_sent', displayName: 'Notifications Sent', description: 'Number of notifications sent' },
		{ metricName: 'message_threads', displayName: 'Message Threads', description: 'Number of message threads created' },
		{ metricName: 'file_uploads', displayName: 'File Uploads', description: 'Number of files uploaded' },
		{ metricName: 'storage_used_mb', displayName: 'Storage Used (MB)', description: 'Storage used in megabytes' },
		{ metricName: 'device_logins', displayName: 'Device Logins', description: 'Number of device logins by staff' },
		{ metricName: 'teleconsultations', displayName: 'Teleconsultations', description: 'Number of teleconsultations conducted' },
		{ metricName: 'room_bookings', displayName: 'Room Bookings', description: 'Number of hospital room bookings' },
		{ metricName: 'equipment_usage', displayName: 'Equipment Usage', description: 'Number of times equipment used' },
		{ metricName: 'surgeries_scheduled', displayName: 'Surgeries Scheduled', description: 'Number of surgeries scheduled' },
		{ metricName: 'vitals_monitoring_entries', displayName: 'Vitals Monitoring Entries', description: 'Number of vitals monitoring entries' },
		{ metricName: 'emergency_cases_handled', displayName: 'Emergency Cases Handled', description: 'Number of emergency cases handled' },
		{ metricName: 'discharges', displayName: 'Discharges', description: 'Number of patients discharged' },
		{ metricName: 'referrals_sent', displayName: 'Referrals Sent', description: 'Number of referrals sent' },
		{ metricName: 'reports_generated', displayName: 'Reports Generated', description: 'Number of reports generated' },
		{ metricName: 'audit_log_entries', displayName: 'Audit Log Entries', description: 'Number of audit log entries' },
		{ metricName: 'queue_tokens_issued', displayName: 'Queue Tokens Issued', description: 'Number of queue tokens issued' },
	];
}
