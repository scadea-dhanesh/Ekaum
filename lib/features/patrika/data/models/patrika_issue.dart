class PatrikaIssue {
  final String id;
  final String title;
  final String? pdfUrl;
  final String? coverUrl;
  final double? price;
  final DateTime? publishedAt;
  final String? month;
  final int? year;

  PatrikaIssue({
    required this.id,
    required this.title,
    this.pdfUrl,
    this.coverUrl,
    this.price,
    this.publishedAt,
    this.month,
    this.year,
  });

  factory PatrikaIssue.fromJson(Map<String, dynamic> json) {
    final pub = json['published_at'] != null
        ? DateTime.tryParse(json['published_at'] as String)
        : null;
    return PatrikaIssue(
      id: json['id'] as String,
      title: json['title'] as String,
      pdfUrl: json['pdf_url'] as String?,
      coverUrl: json['cover_url'] as String?,
      price: (json['price'] as num?)?.toDouble(),
      publishedAt: pub,
      month: json['month'] as String? ?? (pub != null ? _monthName(pub.month) : null),
      year: json['year'] as int? ?? pub?.year,
    );
  }

  static String _monthName(int m) {
    const names = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return names[m - 1];
  }
}
