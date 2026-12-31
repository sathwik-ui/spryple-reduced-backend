-- get_clients_status_wise_count_v2
-- Product Admin dashboard Count card, 60-day rule:
--   Active            = a renewal (client_renewal_details) covers CURDATE()
--   Pending Renewals  = not active, latest valid_to >= CURDATE() - 60 days
--   Inactive          = not active, latest valid_to older than 60 days (or no usable valid_to)
-- The original get_clients_status_wise_count is left untouched.

DROP PROCEDURE IF EXISTS `get_clients_status_wise_count_v2`;

DELIMITER ;;
CREATE DEFINER=`root`@`%` PROCEDURE `get_clients_status_wise_count_v2`()
BEGIN
  SELECT
    COUNT(*)                                        AS clients_count,
    SUM(client_status = 'Active')                   AS active_count,
    SUM(client_status = 'Pending Renewals')         AS renewals_count,
    SUM(client_status = 'Inactive')                 AS inactive_count
  FROM (
    SELECT CASE
             WHEN x.is_active = 1 THEN 'Active'
             WHEN x.latest_valid_to >= CURDATE() - INTERVAL 60 DAY THEN 'Pending Renewals'
             ELSE 'Inactive'
           END AS client_status
    FROM spryple_clients sc
    JOIN (
      SELECT cpd.client_id,
             MAX(crd.valid_to) AS latest_valid_to,
             MAX(CURDATE() BETWEEN crd.valid_from AND crd.valid_to) AS is_active
      FROM client_plan_details cpd
      JOIN client_renewal_details crd ON crd.client_plan_detail_id = cpd.id
      GROUP BY cpd.client_id
    ) x ON x.client_id = sc.id
  ) t;
END ;;
DELIMITER ;
