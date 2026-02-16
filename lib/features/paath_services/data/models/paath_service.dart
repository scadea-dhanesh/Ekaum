class PaathService {
  final String id;
  final String name;
  final String description;
  final double price;
  final bool isFamilyService;

  PaathService({
    required this.id,
    required this.name,
    required this.description,
    required this.price,
    this.isFamilyService = false,
  });

  static List<PaathService> getAvailableServices() {
    return [
      PaathService(
        id: '1',
        name: 'Maha Mrityunjaya Jaap',
        description: 'Maha Mrityunjaya Jaap service',
        price: 1100,
      ),
      PaathService(
        id: '2',
        name: 'Sunderkand Paath',
        description: 'Sunderkand Paath service',
        price: 500,
        isFamilyService: true,
      ),
    ];
  }

  factory PaathService.fromJson(Map<String, dynamic> json) {
    return PaathService(
      id: json['id'] as String,
      name: json['name'] as String? ?? json['title'] as String? ?? '',
      description: json['description'] as String? ?? '',
      price: (json['price'] as num?)?.toDouble() ?? 0,
      isFamilyService: json['is_family_service'] as bool? ?? false,
    );
  }
}
