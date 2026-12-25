CREATE FUNCTION public.storage_asset_is_published(asset_bucket text, asset_path text)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT CASE asset_bucket
    WHEN 'event-images' THEN EXISTS (
      SELECT 1 FROM public.events e WHERE e.published = true AND (
        e.image_url = asset_path OR (
          e.image_url ~ '^https://[^/]+/storage/v1/object/(public|sign|authenticated)/event-images/'
          AND split_part(split_part(e.image_url, '/event-images/', 2), '?', 1) = asset_path
        )
      )
    )
    WHEN 'gallery-assets' THEN EXISTS (
      SELECT 1 FROM public.item_media m JOIN public.items i ON i.id = m.item_id
      WHERE m.storage_path = asset_path AND i.published = true
    )
    ELSE false
  END;
$$;
REVOKE ALL ON FUNCTION public.storage_asset_is_published(text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.storage_asset_is_published(text, text) TO anon, authenticated, service_role;
COMMENT ON FUNCTION public.storage_asset_is_published(text, text) IS 'Returns only published-file visibility; avoids invoking private role policies when anonymous visitors check storage access.';
ALTER POLICY "Published event images read" ON storage.objects USING (bucket_id = 'event-images' AND public.storage_asset_is_published(bucket_id, name));
ALTER POLICY "Staff or published event images read" ON storage.objects USING (bucket_id = 'event-images' AND ((SELECT public.is_staff((SELECT auth.uid()))) OR public.storage_asset_is_published(bucket_id, name)));
ALTER POLICY "Published gallery assets read" ON storage.objects USING (bucket_id = 'gallery-assets' AND public.storage_asset_is_published(bucket_id, name));
ALTER POLICY "Staff or published gallery assets read" ON storage.objects USING (bucket_id = 'gallery-assets' AND ((SELECT public.is_staff((SELECT auth.uid()))) OR public.storage_asset_is_published(bucket_id, name)));