import 'package:http/http.dart' as http;
import 'dart:convert';
import 'api_service.dart';
import '../models/user_model.dart';

class AdminApiService {
  static String get baseUrl => ApiService.baseUrl;

  static Future<Map<String, String>> get _headers async {
    final token = await ApiService.getToken();
    return {
      'Content-Type': 'application/json',
      if (token != null) 'Authorization': 'Bearer $token',
    };
  }

  static Future<AppUser> login(String email, String password) async {
    final response = await http.post(
      Uri.parse('$baseUrl/api/auth/login'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({'email': email, 'password': password}),
    );
    if (response.statusCode == 200) {
      final data = jsonDecode(response.body) as Map<String, dynamic>;
      final token = data['token'] as String?;
      if (token != null) await ApiService.setToken(token);
      final userJson = data['user'] as Map<String, dynamic>? ?? data;
      return AppUser.fromJson(userJson);
    }
    if (response.statusCode == 401) throw Exception('Invalid credentials');
    throw Exception('Login failed: ${response.body}');
  }

  // Avdhan CRUD
  static Future<List<dynamic>> getAvdhanList() async {
    final response = await http.get(
      Uri.parse('$baseUrl/admin/avdhan'),
      headers: await _headers,
    );
    if (response.statusCode == 200) {
      return jsonDecode(response.body) as List<dynamic>;
    }
    throw Exception('Failed to get avdhan list: ${response.body}');
  }

  static Future<Map<String, dynamic>> createAvdhan(Map<String, dynamic> data) async {
    final response = await http.post(
      Uri.parse('$baseUrl/admin/avdhan'),
      headers: await _headers,
      body: jsonEncode(data),
    );
    if (response.statusCode == 200) {
      return jsonDecode(response.body) as Map<String, dynamic>;
    }
    throw Exception('Failed to create avdhan: ${response.body}');
  }

  static Future<Map<String, dynamic>> updateAvdhan(String id, Map<String, dynamic> data) async {
    final response = await http.put(
      Uri.parse('$baseUrl/admin/avdhan/$id'),
      headers: await _headers,
      body: jsonEncode(data),
    );
    if (response.statusCode == 200) {
      return jsonDecode(response.body) as Map<String, dynamic>;
    }
    throw Exception('Failed to update avdhan: ${response.body}');
  }

  static Future<void> deleteAvdhan(String id) async {
    final response = await http.delete(
      Uri.parse('$baseUrl/admin/avdhan/$id'),
      headers: await _headers,
    );
    if (response.statusCode != 200) {
      throw Exception('Failed to delete avdhan: ${response.body}');
    }
  }

  // Samagam CRUD
  static Future<List<dynamic>> getSamagamList() async {
    final response = await http.get(
      Uri.parse('$baseUrl/admin/samagam'),
      headers: await _headers,
    );
    if (response.statusCode == 200) {
      return jsonDecode(response.body) as List<dynamic>;
    }
    throw Exception('Failed to get samagam list: ${response.body}');
  }

  static Future<Map<String, dynamic>> createSamagam(Map<String, dynamic> data) async {
    final response = await http.post(
      Uri.parse('$baseUrl/admin/samagam'),
      headers: await _headers,
      body: jsonEncode(data),
    );
    if (response.statusCode == 200) {
      return jsonDecode(response.body) as Map<String, dynamic>;
    }
    throw Exception('Failed to create samagam: ${response.body}');
  }

  static Future<Map<String, dynamic>> updateSamagam(String id, Map<String, dynamic> data) async {
    final response = await http.put(
      Uri.parse('$baseUrl/admin/samagam/$id'),
      headers: await _headers,
      body: jsonEncode(data),
    );
    if (response.statusCode == 200) {
      return jsonDecode(response.body) as Map<String, dynamic>;
    }
    throw Exception('Failed to update samagam: ${response.body}');
  }

  static Future<void> deleteSamagam(String id) async {
    final response = await http.delete(
      Uri.parse('$baseUrl/admin/samagam/$id'),
      headers: await _headers,
    );
    if (response.statusCode != 200) {
      throw Exception('Failed to delete samagam: ${response.body}');
    }
  }

  // Patrika CRUD
  static Future<List<dynamic>> getPatrikaList() async {
    final response = await http.get(
      Uri.parse('$baseUrl/admin/patrika'),
      headers: await _headers,
    );
    if (response.statusCode == 200) {
      return jsonDecode(response.body) as List<dynamic>;
    }
    throw Exception('Failed to get patrika list: ${response.body}');
  }

  static Future<Map<String, dynamic>> createPatrika(Map<String, dynamic> data) async {
    final response = await http.post(
      Uri.parse('$baseUrl/admin/patrika'),
      headers: await _headers,
      body: jsonEncode(data),
    );
    if (response.statusCode == 200) {
      return jsonDecode(response.body) as Map<String, dynamic>;
    }
    throw Exception('Failed to create patrika: ${response.body}');
  }

  static Future<Map<String, dynamic>> updatePatrika(String id, Map<String, dynamic> data) async {
    final response = await http.put(
      Uri.parse('$baseUrl/admin/patrika/$id'),
      headers: await _headers,
      body: jsonEncode(data),
    );
    if (response.statusCode == 200) {
      return jsonDecode(response.body) as Map<String, dynamic>;
    }
    throw Exception('Failed to update patrika: ${response.body}');
  }

  static Future<void> deletePatrika(String id) async {
    final response = await http.delete(
      Uri.parse('$baseUrl/admin/patrika/$id'),
      headers: await _headers,
    );
    if (response.statusCode != 200) {
      throw Exception('Failed to delete patrika: ${response.body}');
    }
  }

  // Users Management
  static Future<List<dynamic>> getUsersList() async {
    final response = await http.get(
      Uri.parse('$baseUrl/admin/users'),
      headers: await _headers,
    );
    if (response.statusCode == 200) {
      return jsonDecode(response.body) as List<dynamic>;
    }
    throw Exception('Failed to get users list: ${response.body}');
  }

  static Future<Map<String, dynamic>> updateUser(String id, Map<String, dynamic> data) async {
    final response = await http.put(
      Uri.parse('$baseUrl/admin/users/$id'),
      headers: await _headers,
      body: jsonEncode(data),
    );
    if (response.statusCode == 200) {
      return jsonDecode(response.body) as Map<String, dynamic>;
    }
    throw Exception('Failed to update user: ${response.body}');
  }

  static Future<void> deleteUser(String id) async {
    final response = await http.delete(
      Uri.parse('$baseUrl/admin/users/$id'),
      headers: await _headers,
    );
    if (response.statusCode != 200) {
      throw Exception('Failed to delete user: ${response.body}');
    }
  }

  // Donations Management
  static Future<List<dynamic>> getDonationsList() async {
    final response = await http.get(
      Uri.parse('$baseUrl/admin/donations'),
      headers: await _headers,
    );
    if (response.statusCode == 200) {
      return jsonDecode(response.body) as List<dynamic>;
    }
    throw Exception('Failed to get donations list: ${response.body}');
  }

  // Paath Forms Management
  static Future<List<dynamic>> getPaathFormsList() async {
    final response = await http.get(
      Uri.parse('$baseUrl/admin/paath-forms'),
      headers: await _headers,
    );
    if (response.statusCode == 200) {
      return jsonDecode(response.body) as List<dynamic>;
    }
    throw Exception('Failed to get paath forms list: ${response.body}');
  }
}

