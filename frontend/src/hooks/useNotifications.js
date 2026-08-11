import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteNotifications, getNotifications } from "../api/notificationApi";

export const useNotifications = () => {
  const queryClient = useQueryClient();

  const notificationsQuery = useQuery({
    queryKey: ["notifications"],
    queryFn: getNotifications,
  });

  const deleteNotificationsMutation = useMutation({
    mutationFn: deleteNotifications,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["notifications"],
      });
    },
  });

  return {
    notificationsQuery,
    deleteNotificationsMutation,
  };
};
