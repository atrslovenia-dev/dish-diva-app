DROP POLICY "Public read event images" ON storage.objects;
DROP POLICY "Public read gallery-assets" ON storage.objects;

CREATE POLICY "Published event images read" ON storage.objects
FOR SELECT TO anon
USING (bucket_id = 'event-images' AND EXISTS (
  SELECT 1 FROM public.events e
  WHERE e.published = true AND (
    e.image_url = storage.objects.name OR
    (e.image_url ~ '^https://[^/]+/storage/v1/object/(public|sign|authenticated)/event-images/'
      AND split_part(split_part(e.image_url, '/event-images/', 2), '?', 1) = storage.objects.name)
  )
));
CREATE POLICY "Staff or published event images read" ON storage.objects
FOR SELECT TO authenticated
USING (bucket_id = 'event-images' AND (
  (SELECT public.is_staff((SELECT auth.uid()))) OR EXISTS (
    SELECT 1 FROM public.events e
    WHERE e.published = true AND (
      e.image_url = storage.objects.name OR
      (e.image_url ~ '^https://[^/]+/storage/v1/object/(public|sign|authenticated)/event-images/'
        AND split_part(split_part(e.image_url, '/event-images/', 2), '?', 1) = storage.objects.name)
    )
  )
));
CREATE POLICY "Published gallery assets read" ON storage.objects
FOR SELECT TO anon
USING (bucket_id = 'gallery-assets' AND EXISTS (
  SELECT 1 FROM public.item_media m JOIN public.items i ON i.id = m.item_id
  WHERE m.storage_path = storage.objects.name AND i.published = true
));
CREATE POLICY "Staff or published gallery assets read" ON storage.objects
FOR SELECT TO authenticated
USING (bucket_id = 'gallery-assets' AND (
  (SELECT public.is_staff((SELECT auth.uid()))) OR EXISTS (
    SELECT 1 FROM public.item_media m JOIN public.items i ON i.id = m.item_id
    WHERE m.storage_path = storage.objects.name AND i.published = true
  )
));