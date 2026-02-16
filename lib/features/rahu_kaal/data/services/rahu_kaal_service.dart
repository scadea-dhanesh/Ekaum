/// Rahu Kaal timing calculation based on sunrise/sunset and weekday.
class RahuKaalService {
  static Map<String, String> calculateTimings({
    required double latitude,
    required double longitude,
    required DateTime date,
    String? cityName,
  }) {
    // Simplified: approximate sunrise 6:00, sunset 18:00; Rahu Kaal is 1/8 of day
    const dayMinutes = 12 * 60; // 12 hours from 6 to 18
    const rahuDurationMinutes = dayMinutes / 8;

    // Rahu Kaal varies by weekday (simplified offsets in minutes from sunrise)
    final weekday = date.weekday; // 1=Mon .. 7=Sun
    final startOffset = (weekday - 1) * (dayMinutes / 8);
    final startMinutes = startOffset;
    final endMinutes = startOffset + rahuDurationMinutes;

    final startHour = 6 + (startMinutes ~/ 60);
    final startMin = (startMinutes % 60).round();
    final endHour = 6 + (endMinutes ~/ 60);
    final endMin = (endMinutes % 60).round();

    return {
      'start': '${startHour.toString().padLeft(2, '0')}:${startMin.toString().padLeft(2, '0')}',
      'end': '${endHour.toString().padLeft(2, '0')}:${endMin.toString().padLeft(2, '0')}',
      'cityName': cityName ?? '',
      'stateName': '',
      'date': '${date.day}/${date.month}/${date.year}',
    };
  }

  static String formatResultForCopy(Map<String, String> timings) {
    final buffer = StringBuffer();
    buffer.writeln('Rahu Kaal Timings');
    buffer.writeln('Date: ${timings['date'] ?? ''}');
    buffer.writeln('Start: ${timings['start'] ?? ''}');
    buffer.writeln('End: ${timings['end'] ?? ''}');
    if ((timings['cityName'] ?? '').isNotEmpty) {
      buffer.writeln('Location: ${timings['cityName']}');
    }
    return buffer.toString();
  }
}
