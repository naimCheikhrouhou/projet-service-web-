package tn.pharmasim.config;

import static org.bson.codecs.configuration.CodecRegistries.fromProviders;
import static org.bson.codecs.configuration.CodecRegistries.fromRegistries;

import java.io.IOException;
import java.io.InputStream;
import java.util.Properties;

import org.bson.codecs.configuration.CodecRegistry;
import org.bson.codecs.pojo.PojoCodecProvider;

import com.mongodb.ConnectionString;
import com.mongodb.MongoClientSettings;
import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoClients;
import com.mongodb.client.MongoDatabase;

public final class MongoConfig {

    private static final Properties PROPS = new Properties();
    private static MongoClient client;

    static {
        try (InputStream in = MongoConfig.class.getResourceAsStream("/application.properties")) {
            if (in == null) {
                throw new IllegalStateException("application.properties introuvable");
            }
            PROPS.load(in);
        } catch (IOException e) {
            throw new IllegalStateException("Lecture de application.properties impossible", e);
        }
    }

    private MongoConfig() { }

    public static String get(String key) {
        return PROPS.getProperty(key);
    }

    public static synchronized MongoClient client() {
        if (client == null) {
            CodecRegistry pojo = fromProviders(PojoCodecProvider.builder().automatic(true).build());
            CodecRegistry registry = fromRegistries(MongoClientSettings.getDefaultCodecRegistry(), pojo);
            MongoClientSettings settings = MongoClientSettings.builder()
                    .applyConnectionString(new ConnectionString(get("mongo.uri")))
                    .codecRegistry(registry)
                    .build();
            client = MongoClients.create(settings);
        }
        return client;
    }

    public static MongoDatabase database() {
        return client().getDatabase(get("mongo.database"));
    }

    public static synchronized void close() {
        if (client != null) {
            client.close();
            client = null;
        }
    }
}