import 'package:flutter/material.dart';
import '../../../../core/services/admin_api_service.dart';
import '../../../../core/theme/app_theme.dart';

class AvdhanFormPage extends StatefulWidget {
  final Map<String, dynamic>? item;

  const AvdhanFormPage({super.key, this.item});

  @override
  State<AvdhanFormPage> createState() => _AvdhanFormPageState();
}

class _AvdhanFormPageState extends State<AvdhanFormPage> {
  final _formKey = GlobalKey<FormState>();
  final _titleController = TextEditingController();
  final _descriptionController = TextEditingController();
  final _audioUrlController = TextEditingController();
  final _thumbnailUrlController = TextEditingController();
  final _durationController = TextEditingController();
  bool _isLoading = false;

  @override
  void initState() {
    super.initState();
    if (widget.item != null) {
      _titleController.text = widget.item!['title'] ?? '';
      _descriptionController.text = widget.item!['description'] ?? '';
      _audioUrlController.text = widget.item!['audioUrl'] ?? '';
      _thumbnailUrlController.text = widget.item!['thumbnailUrl'] ?? '';
      _durationController.text = (widget.item!['duration'] ?? 0).toString();
    }
  }

  @override
  void dispose() {
    _titleController.dispose();
    _descriptionController.dispose();
    _audioUrlController.dispose();
    _thumbnailUrlController.dispose();
    _durationController.dispose();
    super.dispose();
  }

  Future<void> _save() async {
    if (!_formKey.currentState!.validate()) return;

    setState(() => _isLoading = true);

    try {
      final data = {
        'title': _titleController.text.trim(),
        'description': _descriptionController.text.trim(),
        'audioUrl': _audioUrlController.text.trim(),
        'thumbnailUrl': _thumbnailUrlController.text.trim(),
        'duration': int.tryParse(_durationController.text) ?? 0,
      };

      if (widget.item != null) {
        await AdminApiService.updateAvdhan(widget.item!['id'] as String, data);
      } else {
        await AdminApiService.createAvdhan(data);
      }

      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text(widget.item != null ? 'Avdhan updated' : 'Avdhan created'),
          ),
        );
        Navigator.pop(context, true);
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Error: ${e.toString()}')),
        );
      }
    } finally {
      if (mounted) {
        setState(() => _isLoading = false);
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.transparent,
      appBar: AppBar(
        title: Text(widget.item != null ? 'Edit Avdhan' : 'Create Avdhan'),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Form(
          key: _formKey,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              TextFormField(
                controller: _titleController,
                decoration: const InputDecoration(labelText: 'Title *'),
                validator: (value) => value?.isEmpty ?? true ? 'Title is required' : null,
              ),
              const SizedBox(height: 16),
              TextFormField(
                controller: _descriptionController,
                decoration: const InputDecoration(labelText: 'Description'),
                maxLines: 3,
              ),
              const SizedBox(height: 16),
              TextFormField(
                controller: _audioUrlController,
                decoration: const InputDecoration(labelText: 'Audio URL *'),
                validator: (value) => value?.isEmpty ?? true ? 'Audio URL is required' : null,
              ),
              const SizedBox(height: 16),
              TextFormField(
                controller: _thumbnailUrlController,
                decoration: const InputDecoration(labelText: 'Thumbnail URL'),
              ),
              const SizedBox(height: 16),
              TextFormField(
                controller: _durationController,
                decoration: const InputDecoration(labelText: 'Duration (seconds)'),
                keyboardType: TextInputType.number,
              ),
              const SizedBox(height: 24),
              ElevatedButton(
                onPressed: _isLoading ? null : _save,
                child: _isLoading
                    ? const SizedBox(
                        height: 20,
                        width: 20,
                        child: CircularProgressIndicator(strokeWidth: 2),
                      )
                    : Text(widget.item != null ? 'Update' : 'Create'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

