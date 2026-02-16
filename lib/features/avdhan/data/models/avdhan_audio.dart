class AvdhanAudio {
  final String id;
  final String title;
  final String? description;
  final String? audioUrl;
  final String? duration;
  final DateTime? createdAt;

  AvdhanAudio({
    required this.id,
    required this.title,
    this.description,
    this.audioUrl,
    this.duration,
    this.createdAt,
  });

  factory AvdhanAudio.fromJson(Map<String, dynamic> json) {
    return AvdhanAudio(
      id: json['id'] as String,
      title: json['title'] as String,
      description: json['description'] as String?,
      audioUrl: json['audio_url'] as String?,
      duration: json['duration'] as String?,
      createdAt: json['created_at'] != null
          ? DateTime.tryParse(json['created_at'] as String)
          : null,
    );
  }
}
