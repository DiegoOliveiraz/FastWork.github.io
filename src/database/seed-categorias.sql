BEGIN;

UPDATE categorias AS existentes
SET st_ativo = true,
    ds_icone = COALESCE(existentes.ds_icone, padrao.ds_icone)
FROM (VALUES
  ('Casa', 'house'),
  ('Limpeza', 'stars'),
  ('Tecnologia', 'laptop'),
  ('Pessoas', 'people'),
  ('Transporte', 'truck'),
  ('Beleza e eventos', 'camera')
) AS padrao(nm_categoria, ds_icone)
WHERE lower(existentes.nm_categoria) = lower(padrao.nm_categoria);

INSERT INTO categorias (nm_categoria, ds_icone, st_ativo)
SELECT padrao.nm_categoria, padrao.ds_icone, true
FROM (VALUES
  ('Casa', 'house'),
  ('Limpeza', 'stars'),
  ('Tecnologia', 'laptop'),
  ('Pessoas', 'people'),
  ('Transporte', 'truck'),
  ('Beleza e eventos', 'camera')
) AS padrao(nm_categoria, ds_icone)
WHERE NOT EXISTS (
  SELECT 1
  FROM categorias existentes
  WHERE lower(existentes.nm_categoria) = lower(padrao.nm_categoria)
);

COMMIT;
